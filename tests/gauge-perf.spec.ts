import { test, expect } from '@grafana/plugin-e2e';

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
const UPDATE_COUNT = 100;
const CHUNK_SIZE = 20;
// Gap between mutation bursts. Clicking while the previous query is still in
// flight makes Grafana silently drop the refresh, so burst-end timing (see
// QUIET_MS) makes sure the gap starts after the data commit.
const SETTLE_MS = 80;
// A burst counts as done after this long without mutations; reported render
// time excludes this detection latency (resolves at the last mutation's time).
const QUIET_MS = 10;
const MUTATION_TIMEOUT_MS = 3000;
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
        options: PANEL_OPTIONS,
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

    // --- Phase 2: CPU/memory envelope around the update loop.
    const client = await context.newCDPSession(page);
    await client.send('Performance.enable');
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

    const samples: UpdateSample[] = [];
    const chunkMetrics: MetricMap[] = [];
    for (let c = 0; c < UPDATE_COUNT / CHUNK_SIZE; c++) {
      const queriesBefore = queryCount;
      const part = await page.evaluate(runUpdates, {
        count: CHUNK_SIZE,
        baseIndex: c * CHUNK_SIZE,
        delayMs: SETTLE_MS,
        quietMs: QUIET_MS,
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

    // Same treatment on the after side: post-GC delta = growth the loop retained.
    await gcAndSettle((m) => client.send(m), 150);
    const metricsAfter = await metricsOf((m) => client.send(m));
    const svgNodesAfter = await page.evaluate(
      (sel: string) => document.querySelector(sel)?.querySelectorAll('*').length ?? -1,
      SVG_SEL
    );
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
        chunkSize: CHUNK_SIZE,
        settleMs: SETTLE_MS,
        grafanaVersion,
        dashboard: `${DASHBOARD_UID} (24x12, options mirroring D3Gauge-Smoke, needle animation off)`,
        measuredAt: new Date().toISOString(),
      },
      load: { ...load, loadWallMs },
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

    await testInfo.attach('gauge-perf-baseline.json', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    });

    expect(queryCount).toBe(UPDATE_COUNT);
    expect(stats.timedOut, 'every update must produce an SVG mutation').toBe(0);
    expect(stats.n).toBe(UPDATE_COUNT);
  });
});