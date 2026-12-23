import { test, expect } from '@grafana/plugin-e2e';
import type { Route } from '@playwright/test';

/**
 * Render-performance baseline for the gauge panel.
 *
 * Phases:
 *  1. Load — create a fresh single-panel dashboard via the API, navigate to it,
 *     measure plugin bundle fetch (resource timing), FCP, and time-to-SVG-visible.
 *  2. Updates — 100 refresh clicks with deterministic seeded values served by a
 *     route interceptor on /api/ds/query; per-update render time measured
 *     in-page as click-dispatch → first SVG mutation burst (React commit).
 *  3. Memory/CPU — CDP Performance.getMetrics sampled before/between/after the
 *     update chunks (heap, DOM nodes, script/layout/task durations).
 *
 * Timing is wall-clock sensitive: this spec is skipped on CI on purpose.
 * Run locally against the docker Grafana (pnpm server) — see tests/_README? No:
 *   GRAFANA_URL=http://localhost:3000 pnpm exec playwright test tests/gauge-perf.spec.ts
 */

const SEED = 42;
// 100 updates is the committed baseline; raise via GAUGE_PERF_UPDATES for
// function-level attribution with statistical resolution (profiler runs).
const UPDATE_COUNT = Number(process.env.GAUGE_PERF_UPDATES ?? '100');
const CHUNK_SIZE = 20;
// Gap between mutation bursts. Clicking while the previous query is still in
// flight makes Grafana silently drop the refresh, so burst-end timing (see
// QUIET_MS) makes sure the gap starts after the data commit.
const SETTLE_MS = 80;
// A burst counts as done after this long without mutations; reported render
// time excludes this detection latency (resolves at the last mutation's time).
const QUIET_MS = 10;
// With needle animation on, mutations arrive once per animation frame (~16ms
// apart), so a 10ms quiet window would falsely end the burst mid-animation.
// Span frames instead, and let each transition finish before the next click.
const ANIM_QUIET_MS = 40;
const ANIM_GAP_EXTRA_MS = 60;
// Load-settle window: collect SVG mutations until this quiet duration (capped),
// exposing staged rendering — parts of the gauge (notably the needle, whose
// transform is applied post-paint by an effect through the d3 timer) landing in
// later bursts than the first paint.
const LOAD_QUIET_MS = 400;
const LOAD_CAP_MS = 6000;
// Kiosk-like CPU slowdown via CDP (GAUGE_PERF_CPU_THROTTLE=4).
const CPU_THROTTLE = Number(process.env.GAUGE_PERF_CPU_THROTTLE ?? '0');
// Kiosk-like slow datasource: delay every /api/ds/query response by this many
// ms so the panel's pre-data render window is observable (GAUGE_PERF_QUERY_DELAY_MS=2000).
const QUERY_DELAY_MS = Number(process.env.GAUGE_PERF_QUERY_DELAY_MS ?? '0');
const MUTATION_TIMEOUT_MS = 3000;
// Opt-in function-level CPU profile of the update loop (GAUGE_PERF_PROFILE=1).
const PROFILE = Boolean(process.env.GAUGE_PERF_PROFILE);
// Scenario knob: JSON object shallow-merged over PANEL_OPTIONS, e.g.
// GAUGE_PERF_PANEL_OPTIONS='{"animateNeedleValueTransition":true,"animateNeedleValueTransitionSpeed":400}'
const panelOptionsOverride: Record<string, unknown> = process.env.GAUGE_PERF_PANEL_OPTIONS
  ? (JSON.parse(process.env.GAUGE_PERF_PANEL_OPTIONS) as Record<string, unknown>)
  : {};
const DASHBOARD_UID = 'briangann-gauge-perf';
const SVG_SEL = 'svg[viewBox^="0,0,"]';
// Observed live on Grafana 12.4.17 (throwaway observation spec): the toolbar
// refresh control carries this core testid; the sibling interval button does not.
const REFRESH_SEL = '[data-testid="data-testid RefreshPicker run button"]';

type UpdateSample = { i: number; renderMs: number; timedOut: boolean; note?: string };
type MetricMap = Record<string, number>;

// mulberry32: tiny deterministic PRNG — same seed → same value sequence every run.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Mirrors the observed testdata random_walk response schema exactly
// (fields: time + A-series number; 1s interval; meta.custom.customStat).
function buildQueryResponse(times: number[], values: number[]): unknown {
  return {
    results: {
      A: {
        status: 200,
        frames: [
          {
            schema: {
              refId: 'A',
              meta: { type: 'timeseries-multi', typeVersion: [0, 0], custom: { customStat: 10 } },
              fields: [
                {
                  name: 'time',
                  type: 'time',
                  typeInfo: { frame: 'time.Time' },
                  config: { interval: 1000 },
                },
                {
                  name: 'A-series',
                  type: 'number',
                  typeInfo: { frame: 'float64', nullable: true },
                  labels: {},
                },
              ],
            },
            data: { values: [times, values] },
          },
        ],
      },
    },
  };
}

// Panel options copied verbatim from provisioning/dashboards/dashboards/D3Gauge-Smoke.json
// so the baseline renders the same structure (ticks, threshold bands, labels) as
// the established smoke fixture. animateNeedleValueTransition stays false:
// we measure the render commit, not the needle transition timeline.
const PANEL_OPTIONS: Record<string, unknown> = {
  allowNeedleCrossLimits: false,
  animateNeedleValueTransition: false,
  animateNeedleValueTransitionSpeed: 0,
  edgeWidth: 0.05,
  formatTickLabelsWithUnit: false,
  gaugeRadius: 0,
  innerColor: '#ffffff',
  markerEndEnabled: false,
  markerEndShape: 'arrow',
  markerStartEnabled: false,
  markerStartShape: 'circle',
  maxNeedleAngle: 320,
  maxTickAngle: 300,
  maxValue: 100,
  minValue: 0,
  needleColor: '#0099cc',
  needleCrossLimitDegrees: 5,
  needleLengthNeg: 0,
  needleTickGap: 0.05,
  needleWidth: 5,
  operatorName: 'last',
  outerEdgeColor: '#0099cc',
  padding: 0.05,
  pivotColor: '#999999',
  pivotRadius: 0.1,
  showThresholdBandLowerRange: true,
  showThresholdBandMiddleRange: true,
  showThresholdBandOnGauge: true,
  showThresholdBandUpperRange: true,
  showThresholdStateOnBackground: false,
  showThresholdStateOnTitle: false,
  showThresholdStateOnValue: true,
  showTitle: true,
  showValue: true,
  showTickLabels: true,
  wrapValues: false,
  tickEdgeGap: 0.05,
  tickFont: 'Inter',
  tickLabelColor: '#000000',
  tickLabelFontSize: 14,
  tickLengthMaj: 0.15,
  tickLengthMin: 0.05,
  tickMajorColor: '#0099CC',
  tickMapConfig: { tickMaps: [], enabled: true },
  tickMinorColor: '#000000',
  tickSpacingMajor: 10,
  tickSpacingMinor: 5,
  tickWidthMajor: 5,
  tickWidthMinor: 1,
  ticknessGaugeBasis: 200,
  titleFont: 'Inter',
  titleFontSize: 22,
  titleYOffset: 0,
  unitsLabelColor: '#000000',
  valueFont: 'Inter',
  valueFontSize: 22,
  valueYOffset: 0,
  zeroNeedleAngle: 40,
  zeroTickAngle: 60,
};

function makeDashboard(dsUid: string): Record<string, unknown> {
  return {
    uid: DASHBOARD_UID,
    title: 'Gauge Perf Baseline',
    tags: ['e2e', 'perf'],
    timezone: '',
    schemaVersion: 39,
    version: 1,
    refresh: '',
    editable: true,
    time: { from: 'now-1h', to: 'now' },
    annotations: { list: [] },
    templating: { list: [] },
    panels: [
      {
        id: 1,
        type: 'briangann-gauge-panel',
        title: 'Perf Baseline Gauge',
        datasource: { type: 'testdata', uid: dsUid },
        gridPos: { h: 12, w: 24, x: 0, y: 0 },
        fieldConfig: {
          defaults: {
            mappings: [],
            thresholds: {
              mode: 'absolute',
              steps: [
                { color: 'green', value: null },
                { color: 'orange', value: 60 },
                { color: 'red', value: 90 },
              ],
            },
            unit: 'percent',
          },
          overrides: [],
        },
        options: { ...PANEL_OPTIONS, ...panelOptionsOverride },
        targets: [
          {
            datasource: { type: 'testdata', uid: dsUid },
            max: 100,
            min: 0,
            noise: 2,
            refId: 'A',
            scenarioId: 'random_walk',
            seriesCount: 1,
            spread: 10,
            startValue: 50,
          },
        ],
      },
    ],
  };
}

type RunUpdatesOpts = {
  count: number;
  baseIndex: number;
  delayMs: number;
  quietMs: number;
  timeoutMs: number;
  svgSel: string;
  btnSel: string;
};

// Node-side: force GC + brief settle so memory snapshots reflect steady state
// instead of parse-time spikes the loop's GC would later reclaim.
async function gcAndSettle(
  send: (method: string) => Promise<unknown>,
  settleMs: number
): Promise<void> {
  await send('HeapProfiler.enable');
  await send('HeapProfiler.collectGarbage');
  const s = Promise.withResolvers<void>();
  setTimeout(() => s.resolve(), settleMs);
  await s.promise;
}

type CdpProfile = {
  nodes: Array<{
    id: number;
    callFrame: { functionName: string; url: string; lineNumber: number; columnNumber: number };
  }>;
  samples: number[];
  timeDeltas: number[];
};

type ProfileRow = { fn: string; at: string; url: string; selfMs: number };

// Aggregate CDP profiler samples into self-time per function (timeDeltas are µs).
function topFunctions(p: CdpProfile, limit = 25): ProfileRow[] {
  const byId = new Map(p.nodes.map((n) => [n.id, n]));
  const self = new Map<number, number>();
  for (let i = 0; i < p.samples.length; i++) {
    const id = p.samples[i];
    self.set(id, (self.get(id) ?? 0) + Math.max(p.timeDeltas[i] ?? 0, 0));
  }
  return [...self.entries()]
    .map(([id, us]) => {
      const n = byId.get(id);
      return {
        fn: n?.callFrame.functionName || '(anonymous)',
        at: n ? `${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber + 1}` : `node:${id}`,
        url: n?.callFrame.url ?? '',
        selfMs: Math.round((us / 1000) * 10) / 10,
      };
    })
    .sort((a, b) => b.selfMs - a.selfMs)
    .slice(0, limit);
}

// Self-time attributable to the gauge plugin's own bundle vs the Grafana app.
// Match on the plugin path, not the file name: Grafana core also serves a
// module.js (its app bundle) and would pollute a name-based filter.
function pluginSelfTime(p: CdpProfile): { totalMs: number; rows: ProfileRow[] } {
  const rows = topFunctions(p, 100000).filter((r) => r.url.includes('/plugins/briangann-gauge-panel/'));
  return {
    totalMs: Math.round(rows.reduce((s, r) => s + r.selfMs, 0) * 10) / 10,
    rows: rows.slice(0, 15),
  };
}

// Runs entirely in-page: one evaluate per chunk. Each refresh click resolves at
// the END of the following mutation burst (QUIET_MS with no mutations) and
// reports the last mutation's timestamp. Resolving at the FIRST mutation would
// measure Grafana's pre-query chrome flip (~6ms) instead of the data render,
// and would fire the next click while the previous query is still in flight —
// which Grafana then drops. Needle animation is off, so burst end = full render.
async function runUpdates(opts: RunUpdatesOpts): Promise<UpdateSample[]> {
  const samples: UpdateSample[] = [];
  const obsOpts: MutationObserverInit = {
    attributes: true,
    childList: true,
    subtree: true,
    characterData: true,
  };
  let resolveBurst: ((t: number) => void) | null = null;
  let lastMutationAt = 0;
  let quietTimer: number | undefined;
  const obs = new MutationObserver(() => {
    lastMutationAt = performance.now();
    if (!resolveBurst) return;
    window.clearTimeout(quietTimer);
    quietTimer = window.setTimeout(() => {
      const r = resolveBurst;
      resolveBurst = null;
      if (r) r(lastMutationAt);
    }, opts.quietMs);
  });
  for (let i = 0; i < opts.count; i++) {
    // Re-query per iteration: Grafana can replace the toolbar button or the
    // panel content subtree between refreshes. A stale node reference would
    // dispatch clicks into the void (React listens on the root container, so
    // clicks on detached nodes never reach handlers) — that silently stalls
    // the whole loop on mutation timeouts.
    const svg = document.querySelector(opts.svgSel);
    const btn = document.querySelector<HTMLButtonElement>(opts.btnSel);
    if (!svg || !btn) {
      samples.push({
        i: opts.baseIndex + i,
        renderMs: -1,
        timedOut: true,
        note: !btn ? 'btn-missing' : 'svg-missing',
      });
      const settleMiss = Promise.withResolvers<void>();
      setTimeout(() => settleMiss.resolve(), opts.delayMs);
      await settleMiss.promise;
      continue;
    }
    obs.observe(svg.parentElement ?? svg, obsOpts);
    const t0 = performance.now();
    let timedOut = true;
    const armed = Promise.withResolvers<number>();
    resolveBurst = (t) => {
      timedOut = false;
      armed.resolve(t);
    };
    const timeout = Promise.withResolvers<null>();
    setTimeout(() => timeout.resolve(null), opts.timeoutMs);
    btn.click();
    const t1 = await Promise.race([armed.promise, timeout.promise]);
    samples.push({
      i: opts.baseIndex + i,
      renderMs: t1 === null ? -1 : t1 - t0,
      timedOut,
    });
    if (i < opts.count - 1) {
      const settle = Promise.withResolvers<void>();
      setTimeout(() => settle.resolve(), opts.delayMs);
      await settle.promise;
    }
  }
  obs.disconnect();
  return samples;
}

type MetricsResponse = { metrics: Array<{ name: string; value: number }> };

async function metricsOf(send: (method: string) => Promise<MetricsResponse>): Promise<MetricMap> {
  const res = await send('Performance.getMetrics');
  const out: MetricMap = {};
  for (const m of res.metrics) out[m.name] = m.value;
  return out;
}

function summarize(samples: UpdateSample[]) {
  const ok = samples.filter((s) => !s.timedOut).map((s) => s.renderMs).sort((a, b) => a - b);
  const q = (p: number) => ok[Math.min(ok.length - 1, Math.floor((p / 100) * ok.length))];
  const mean = ok.reduce((a, b) => a + b, 0) / (ok.length || 1);
  return {
    n: ok.length,
    timedOut: samples.length - ok.length,
    min: ok[0],
    median: q(50),
    p95: q(95),
    max: ok[ok.length - 1],
    mean: Math.round(mean * 100) / 100,
  };
}

type LoadMutation = { t: number; type: string; target: string; attr: string | null };
type LoadBurst = { tStart: number; tEnd: number; count: number; sample: string[] };

// Group raw mutations into bursts separated by gaps > 40ms.
function groupBursts(muts: LoadMutation[]): LoadBurst[] {
  const bursts: LoadBurst[] = [];
  let cur: LoadBurst | null = null;
  for (const m of muts) {
    if (!cur || m.t - cur.tEnd > 40) {
      if (cur) bursts.push(cur);
      cur = { tStart: m.t, tEnd: m.t, count: 0, sample: [] };
    }
    cur.tEnd = m.t;
    cur.count++;
    if (cur.sample.length < 5) {
      cur.sample.push(`${m.type} ${m.target}${m.attr ? `[${m.attr}]` : ''}`);
    }
  }
  if (cur) bursts.push(cur);
  return bursts;
}

test.describe('gauge render performance baseline', () => {
  // Wall-clock timing is runner-noise sensitive; GitHub Actions minutes are
  // precious. Runs in any local/agent shell (process.env.CI is set by several
  // of those too — gate on the actual CI provider instead). Flip this when
  // adding a dedicated regression-tracking job.
  test.skip(Boolean(process.env.GITHUB_ACTIONS), 'timing-sensitive perf baseline runs locally only');

  test('fresh dashboard load + 100 seeded updates', async ({
    page,
    context,
    gotoDashboardPage,
    grafanaVersion,
  }, testInfo) => {
    test.setTimeout(240_000);

    // CDP session up front: CPU throttling (kiosk emulation) must be active
    // before the first navigation; Phase 2 reuses the same session.
    const client = await context.newCDPSession(page);
    if (CPU_THROTTLE > 1) {
      await client.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLE });
    }

    // --- Phase 0: resolve testdata uid + create the perf dashboard (idempotent).
    await page.goto('/');
    const dsUid = await page.evaluate(async () => {
      const r = await fetch('/api/datasources');
      if (!r.ok) throw new Error(`/api/datasources returned ${r.status}`);
      const list: unknown = await r.json();
      if (!Array.isArray(list)) throw new Error('bad datasources response');
      const items: unknown[] = list;
      for (const ds of items) {
        if (!ds || typeof ds !== 'object' || !('type' in ds) || !('uid' in ds)) continue;
        // Grafana 12 reports the core datasource's runtime type as the plugin
        // id (grafana-testdata-datasource); provisioning files use "testdata".
        const isTestdata = ds.type === 'testdata' || ds.type === 'grafana-testdata-datasource';
        if (isTestdata && typeof ds.uid === 'string') return ds.uid;
      }
      throw new Error(`no testdata datasource provisioned; saw: ${JSON.stringify(list).slice(0, 800)}`);
    });
    const created = await page.evaluate(async (payload: unknown) => {
      const r = await fetch('/api/dashboards/db', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dashboard: payload, overwrite: true }),
      });
      const body: unknown = await r.json().catch(() => null);
      return { status: r.status, ok: r.ok, body };
    }, makeDashboard(dsUid));
    expect(created.ok, `dashboard creation failed: ${JSON.stringify(created.body)}`).toBe(true);

    // --- Phase 1: load baseline (real testdata query, no interception yet).
    // Arm the load-settle collector BEFORE navigation: it watches for the gauge
    // SVG's first DOM insertion (pre-effect, so the needle is still at its
    // baked-in zero angle), records the needle/value state at that instant, and
    // collects every SVG mutation until quiet. Everything after visibility is
    // the kiosk symptom window; a probe started after toBeVisible misses it.
    await page.addInitScript((args: { quietMs: number }) => {
      const state = {
        done: false,
        error: null as string | null,
        svgAt: null as number | null,
        needleAtInsert: null as string | null,
        valueAtInsert: null as string | null,
        muts: [] as Array<{ t: number; type: string; target: string; attr: string | null }>,
        fontsInterAtStart: null as boolean | null,
        fontsReadyMs: null as number | null,
      };
      (window as unknown as { __gaugeSettle: typeof state }).__gaugeSettle = state;
      try {
        let svgObs: MutationObserver | null = null;
        let docObs: MutationObserver | null = null;
        let quietTimer: number | undefined;
        const finish = () => {
          if (state.done) return;
          state.done = true;
          window.clearTimeout(quietTimer);
          svgObs?.disconnect();
          docObs?.disconnect();
        };
        const describe = (m: MutationRecord) => {
          const el = m.target instanceof Element ? m.target : m.target.parentElement;
          return `${m.type} ${el ? el.tagName + (el.id ? '#' + el.id : '') : '?'}${
            m.attributeName ? `[${m.attributeName}]` : ''
          }`;
        };
        const startCollect = (svg: Element) => {
          state.svgAt = Math.round(performance.now());
          const needle = svg.querySelector('#needle path');
          state.needleAtInsert = needle?.getAttribute('transform') ?? null;
          state.valueAtInsert = svg.querySelector('#valueLabels text')?.textContent ?? null;
          state.fontsInterAtStart = document.fonts.check('16px Inter');
          document.fonts.ready.then(() => {
            state.fontsReadyMs = Math.round(performance.now());
          });
          svgObs = new MutationObserver((records) => {
            for (const m of records) {
              state.muts.push({
                t: Math.round(performance.now()),
                type: m.type,
                target: describe(m),
                attr: m.attributeName,
              });
            }
            window.clearTimeout(quietTimer);
            quietTimer = window.setTimeout(finish, args.quietMs);
          });
          svgObs.observe(svg, { attributes: true, childList: true, subtree: true, characterData: true });
          // No mutations at all after insertion: finish one window later.
          quietTimer = window.setTimeout(finish, args.quietMs * 3);
        };
        docObs = new MutationObserver(() => {
          const svg = document.querySelector('svg[viewBox^="0,0,"]');
          if (svg && !state.done) {
            docObs?.disconnect();
            startCollect(svg);
          }
        });
        // Init scripts run pre-parse: documentElement can still be null, so
        // observe `document` itself (its childList includes <html>).
        docObs.observe(document, { childList: true, subtree: true });
        const existing = document.querySelector('svg[viewBox^="0,0,"]');
        if (existing) {
          docObs?.disconnect();
          startCollect(existing);
        }
        window.setTimeout(finish, 20000);
      } catch (e) {
        state.error = String(e);
        state.done = true;
      }
    }, { quietMs: LOAD_QUIET_MS });
    if (QUERY_DELAY_MS > 0) {
      // Registered before Phase 2's seeding route, which is checked first and
      // fulfills without fallback — the delay only affects the load-phase query.
      const delayHandler = async (route: Route) => {
        const wait = Promise.withResolvers<void>();
        setTimeout(() => wait.resolve(), QUERY_DELAY_MS);
        await wait.promise;
        await route.continue();
      };
      await page.route((url) => url.pathname === '/api/ds/query', delayHandler);
    }
    const wallT0 = Date.now();
    await gotoDashboardPage({ uid: DASHBOARD_UID });
    await expect(page.locator(SVG_SEL).first()).toBeVisible({ timeout: 15000 });
    const loadWallMs = Date.now() - wallT0;
    const load = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const navOut =
        nav && 'domComplete' in nav
          ? {
              domComplete: nav.domComplete,
              loadEventEnd: nav.loadEventEnd,
              domContentLoaded: nav.domContentLoadedEventEnd,
            }
          : null;
      const fcp = performance.getEntriesByType('paint').find((p) => p.name === 'first-contentful-paint');
      const pluginResources = performance
        .getEntriesByType('resource')
        .filter((r) => r.name.includes('briangann-gauge-panel'))
        .map((r) => ({
          name: r.name.split('/').slice(-2).join('/'),
          startTime: Math.round(r.startTime),
          duration: Math.round(r.duration),
          transferSize: r.transferSize,
        }));
      return { navOut, fcpMs: fcp ? Math.round(fcp.startTime) : null, pluginResources, svgVisibleAtMs: Math.round(performance.now()) };
    });

    // Wait for the armed collector to finish (quiet window or safety cap).
    await page.waitForFunction(() => (window as unknown as { __gaugeSettle?: { done: boolean } }).__gaugeSettle?.done === true, undefined, {
      timeout: 25000,
    });
    const loadSettle = await page.evaluate(() => (window as unknown as { __gaugeSettle?: unknown }).__gaugeSettle);
    const settle = loadSettle as {
      error: string | null;
      svgAt: number | null;
      needleAtInsert: string | null;
      valueAtInsert: string | null;
      muts: LoadMutation[];
      fontsInterAtStart: boolean | null;
      fontsReadyMs: number | null;
    };
    const bursts = groupBursts(settle.muts);
    console.log(
      `load settle: svgAt=${settle.svgAt}ms bursts=${bursts.length} mutations=${settle.muts.length} ` +
        `needle@insert=${settle.needleAtInsert ?? 'n/a'} value@insert="${settle.valueAtInsert ?? 'n/a'}" ` +
        `fontsInter@start=${settle.fontsInterAtStart} fontsReadyMs=${settle.fontsReadyMs}` +
        (settle.error ? ` ERROR=${settle.error}` : '')
    );
    for (const b of bursts) {
      console.log(`  burst +${b.tStart}..+${b.tEnd}ms n=${b.count}: ${b.sample.join(' | ')}`);
    }

    // --- Phase 2: CPU/memory envelope around the update loop.
    await client.send('Performance.enable');
    if (PROFILE) {
      await client.send('Profiler.enable');
      await client.send('Profiler.start');
    }
    // Without a forced GC here, the post-load heap still carries parse spikes
    // that GC reclaims mid-loop — the heap delta then goes negative and reads
    // as noise instead of signal.
    await gcAndSettle((m) => client.send(m), 300);
    const metricsBefore = await metricsOf((m) => client.send(m));
    const svgNodesBefore = await page.evaluate(
      (sel: string) => document.querySelector(sel)?.querySelectorAll('*').length ?? -1,
      SVG_SEL
    );

    // Deterministic value sequence — identical every run for the same seed.
    const rng = mulberry32(SEED);
    const values: number[] = [];
    for (let i = 0; i < UPDATE_COUNT; i++) values.push(Math.round(rng() * 10000) / 100);

    let queryCount = 0;
    // Discriminator instrumentation: route hits (intercepted) vs raw responses
    // seen on the wire. If route hits stay 0 but responses climb, queries fire
    // but interception misses them; if both stay 0, the refresh click never
    // issues a query.
    let responsesSeen = 0;
    page.on('response', (res) => {
      if (res.url().includes('/api/ds/query')) responsesSeen++;
    });
    await page.route((url) => url.pathname === '/api/ds/query', async (route) => {
      const v = values[Math.min(queryCount, values.length - 1)];
      queryCount++;
      const now = Date.now();
      const times = Array.from({ length: 60 }, (_, k) => now - (59 - k) * 1000);
      const vals = Array.from({ length: 60 }, () => v);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(buildQueryResponse(times, vals)),
      });
    });

    // Animation-aware burst timing: quiet window must span animation frames,
    // and the inter-click gap must outlast the transition or every click
    // interrupts the previous one.
    const animating = panelOptionsOverride.animateNeedleValueTransition === true;
    const animSpeedRaw = panelOptionsOverride.animateNeedleValueTransitionSpeed;
    const animSpeed = typeof animSpeedRaw === 'number' ? animSpeedRaw : 100;
    const quietMs = animating ? ANIM_QUIET_MS : QUIET_MS;
    const gapMs = SETTLE_MS + (animating ? animSpeed + ANIM_GAP_EXTRA_MS : 0);

    const samples: UpdateSample[] = [];
    const chunkMetrics: MetricMap[] = [];
    for (let c = 0; c < UPDATE_COUNT / CHUNK_SIZE; c++) {
      const queriesBefore = queryCount;
      const part = await page.evaluate(runUpdates, {
        count: CHUNK_SIZE,
        baseIndex: c * CHUNK_SIZE,
        delayMs: gapMs,
        quietMs: quietMs,
        timeoutMs: MUTATION_TIMEOUT_MS,
        svgSel: SVG_SEL,
        btnSel: REFRESH_SEL,
      });
      samples.push(...part);
      const chunkStats = summarize(part);
      console.log(
        `chunk ${c}: queries=${queryCount - queriesBefore} responses=${responsesSeen} ` +
          `median=${chunkStats.median}ms p95=${chunkStats.p95}ms timeouts=${chunkStats.timedOut}` +
          (part.some((s) => s.note) ? ` notes=${part.filter((s) => s.note).map((s) => s.note).join(',')}` : '')
      );
      chunkMetrics.push(await metricsOf((m) => client.send(m)));
    }

    let profile: CdpProfile | null = null;
    if (PROFILE) {
      const stopped = (await client.send('Profiler.stop')) as { profile: CdpProfile };
      profile = stopped.profile;
    }

    // Same treatment on the after side: post-GC delta = growth the loop retained.
    await gcAndSettle((m) => client.send(m), 150);
    const metricsAfter = await metricsOf((m) => client.send(m));
    const svgNodesAfter = await page.evaluate(
      (sel: string) => document.querySelector(sel)?.querySelectorAll('*').length ?? -1,
      SVG_SEL
    );
    // Harness-validity proof: the displayed value must track the seeded
    // sequence, not the real testdata series.
    const displayedTexts = await page.evaluate((sel: string) => {
      const svg = document.querySelector(sel);
      return svg ? [...svg.querySelectorAll('text')].map((t) => t.textContent ?? '') : [];
    }, SVG_SEL);
    await page.unroute('**/api/ds/query');
    await client.detach();

    // --- Phase 3: results.
    const stats = summarize(samples);
    const cpuKeys = ['ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration', 'TaskDuration'];
    const cpuDeltas: MetricMap = {};
    for (const k of cpuKeys) {
      cpuDeltas[k + 'Ms'] = Math.round(((metricsAfter[k] ?? 0) - (metricsBefore[k] ?? 0)) * 1000);
    }
    const mem = {
      heapUsedBeforeMb: Math.round((metricsBefore.JSHeapUsedSize ?? 0) / 1048576),
      heapUsedAfterMb: Math.round((metricsAfter.JSHeapUsedSize ?? 0) / 1048576),
      heapDeltaKb: Math.round(((metricsAfter.JSHeapUsedSize ?? 0) - (metricsBefore.JSHeapUsedSize ?? 0)) / 1024),
      domNodesBefore: metricsBefore.Nodes,
      domNodesAfter: metricsAfter.Nodes,
      listenersBefore: metricsBefore.JSEventListeners,
      listenersAfter: metricsAfter.JSEventListeners,
      svgNodesBefore,
      svgNodesAfter,
    };

    const results = {
      meta: {
        seed: SEED,
        updates: UPDATE_COUNT,
        scenario: Object.keys(panelOptionsOverride).length > 0 ? panelOptionsOverride : 'baseline',
        cpuThrottle: CPU_THROTTLE > 1 ? CPU_THROTTLE : 1,
        queryDelayMs: QUERY_DELAY_MS,
        chunkSize: CHUNK_SIZE,
        settleMs: SETTLE_MS,
        grafanaVersion,
        dashboard: `${DASHBOARD_UID} (24x12, options mirroring D3Gauge-Smoke, needle animation off)`,
        measuredAt: new Date().toISOString(),
      },
      load: {
        ...load,
        loadWallMs,
        bursts,
        svgAt: settle.svgAt,
        needleAtInsert: settle.needleAtInsert,
        valueAtInsert: settle.valueAtInsert,
        fontsInterAtStart: settle.fontsInterAtStart,
        fontsReadyMs: settle.fontsReadyMs,
      },
      updateStats: stats,
      cpu: cpuDeltas,
      memory: mem,
      chunkMetrics: chunkMetrics.map((m, i) => ({
        chunk: i,
        heapUsedMb: Math.round((m.JSHeapUsedSize ?? 0) / 1048576),
        nodes: m.Nodes,
        listeners: m.JSEventListeners,
        scriptMs: Math.round((m.ScriptDuration ?? 0) * 1000),
      })),
      samples,
      queryCount,
      displayedTexts,
      pluginSelf: profile ? pluginSelfTime(profile) : undefined,
      profileTop: profile ? topFunctions(profile) : undefined,
    };

    console.table([
      { metric: 'loadWallMs', value: loadWallMs },
      { metric: 'fcpMs', value: load.fcpMs },
      {
        metric: 'moduleJsDurationMs',
        value: load.pluginResources.map((r) => `${r.name.split('/').pop()}:${r.duration}ms`).join(' '),
      },
      { metric: 'svgVisibleAtMs', value: load.svgVisibleAtMs },
      { metric: 'renderMs median', value: stats.median },
      { metric: 'renderMs p95', value: stats.p95 },
      { metric: 'renderMs min/max', value: `${stats.min}/${stats.max}` },
      { metric: 'renderMs mean', value: stats.mean },
      { metric: 'timeouts', value: stats.timedOut },
      { metric: 'heap delta Kb', value: mem.heapDeltaKb },
      { metric: 'DOM nodes delta', value: mem.domNodesAfter - mem.domNodesBefore },
      { metric: 'svg nodes', value: `${svgNodesBefore} -> ${svgNodesAfter}` },
      ...cpuKeys.map((k) => ({ metric: `${k} delta ms`, value: cpuDeltas[k + 'Ms'] })),
    ]);

    console.log(`svg texts after loop: ${displayedTexts.join(' | ')}`);
    if (profile) {
      const top = topFunctions(profile);
      const pt = pluginSelfTime(profile);
      console.log(
        `profile: top ${top.length} functions = ${top.reduce((s, r) => s + r.selfMs, 0).toFixed(1)}ms self-time; ` +
          `plugin bundle total = ${pt.totalMs}ms`
      );
      console.table(top);
      if (pt.rows.length) console.table(pt.rows);
    }

    await testInfo.attach('gauge-perf-baseline.json', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    });

    expect(queryCount).toBe(UPDATE_COUNT);
    expect(stats.timedOut, 'every update must produce an SVG mutation').toBe(0);
    expect(stats.n).toBe(UPDATE_COUNT);
  });
});