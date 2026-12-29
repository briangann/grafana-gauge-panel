# Change Log

All changes noted here.

## v2.4.0 (unreleased)

- Rewrite the docs landing page into a human-readable overview with a preset gallery and a documentation index
- Rewrite the presets page intro, the Choosing a preset section and the presets table in plain language
- Match preset names in the docs to the selector labels: VU dark + rim, + smoked, + industrial, + compass
- Give every preset gallery image descriptive alt text and move the compass tick note next to its entry
- Open the examples page with an orientation paragraph and a sharper search description
- Rewrite the data formats opening and move the percent range rule into Field mapping
- Correct the display name and value font size defaults in the options reference to 21 and rewrite its opening
- Rewrite the troubleshooting opening and description and fix an awkward paragraph wrap
- Rewrite the README as a plugin overview: retitle to D3 Gauge and summarize current capabilities
- Unslop pass: cut em dashes and AI tells from docs, comments and AGENTS.md
- Fix the stale jest path-pattern flag in the AGENTS commands block
- Fix grammar and coherence issues in catalog-docs (option tables, page openings, duplicated steps, trailing newlines)
- Retake every preset screenshot at 432×448 with preset-id filenames; the gallery is captioned and linked from the table
- Give each gallery panel a distinct two-decimal test value so the needles vary across the preset set
- Commit the eslint-clean preset-gallery dashboard JSON and capture script so the gallery screenshots are reproducible
- Add a five-panel threshold-band section to examples with its own reproducible dashboard and capture script
- Give the compass preset a contrasting rose/tick color so the rose reads against the blue needle
- Retake gallery screenshots without Grafana chrome; align band wording in examples with the 0-100 dial
- Add VU dark + industrial and VU dark + compass presets; gallery needle images show each on its shipped face
- Cap Renovate eslint updates below 10.0.0 until eslint-plugin-react ships eslint 10 peer support
- Supply-chain hardening: pnpm trustPolicy + 1-day minimumReleaseAge; Renovate extends config:best-practices
- Add a catalog Documentation tab: catalog-docs/ pages ship with each release; README slims to overview
- Move option tables, presets gallery and worked examples out of the README into catalog-docs/
- Add validate-docs.yml workflow (SHA-pinned, Node 26) running docs:validate on docs changes
- Build docs before packaging in CI so the shipped zip includes catalog-docs (validator docs-path-exists)

- Workflow hygiene: unify checkout pins on v7, minimal cp-update permissions, frozen-lockfile coverage base install
- Correct the AGENTS.md Bundle Stats triggers and refresh the stale action-pin example
- Raise the Grafana floor to >=12.4.0 (12.3 went EOL 2026-08-19); CI matrix input and interaction-test gate follow
- Sweep in-range dev deps: webpack 5.114, @swc/core 1.16, @typescript-eslint 8.77, eslint 9.39.5
- Bump exact pins: d3 7.9.2, d3-ease 3.0.2, d3-scale 4.0.3, tslib 2.9.1, cspell 10.7.0
- Upgrade @stylistic/eslint-plugin to 6 and @testing-library/jest-dom to 8 with its @testing-library/dom 10 peer
- Upgrade jest-junit to 17; its uuid ^14 dependency clears the uuid advisory that 16's uuid 8 hit
- Move packageManager to pnpm 12.31.0
- Cut pnpm audit from 20 findings to 1 with scoped glob 14 / minimatch 11 overrides in the jest chain
- Accept the remaining i18next moderate: pinned by @grafana/i18n's i18next-pseudo; i18next is a bundle external
- Upgrade @grafana core packages from 12.4.2 to 13.4.1; levitate confirms continued >=12.3.0 floor compatibility
- Move react, react-dom and their types to 19 and @testing-library/react to 16; Grafana 13 peers require React >=19
- Cap Renovate @grafana/** updates below 14.0.0 now that the 13.x generation is adopted
- Default the local Grafana container to 13.4.1 in docker-compose
- Bump @grafana/plugin-e2e from 3.8.0 to 4.2.0; its engines (>=22) drop the <=24 Node cap so Node 26 installs cleanly
- Add @axe-core/playwright devDependency; required peer of @grafana/plugin-e2e 4.x
- Upgrade @grafana/sign-plugin from 3.3.3 to 4.0.0; drops proxy-agent for Node-native proxyEnv (needs Node >=24.5)
- Bump @grafana/tsconfig from 2.1.0 to 2.2.0; config contents unchanged
- Address PR review nits: changelog order, unused import, null chip pin, test name
- Cover the post-apply resting state, re-pick cycle, legacy Reset and unknown-marker fallback
- Revert drive-by test reformatting so the feature diff stays focused
- Derive the preset bundle from GaugeOptions and share static defaults between module.ts and presets
- Clarify the preset option description, converge unknown triggers and make chip matching null-safe
- Comment the load-bearing preset spread, theme and match logic
- Lint cleanup: array type annotation in preset bundle matching
- Characterize pre-feature panel loading under the preset base fallback
- Include ticknessGaugeBasis in the preset bundle
- Preset select always shows the base preset with a modified/reset chip
- Presets apply the full static look bundle and track the applied preset
- Address presets review: typed select options, full bundle table pin, README star-finish note
- Document panel presets, the Custom label and theme delta in the README
- Register the Preset editor with derived label and Custom divergence state
- Apply panel presets through the GaugePanel options-change effect
- Add presets module with bundle table, theme delta, apply and match helpers
- Remove the soft and crystal glass variants; the menu is now off/rim/smoked
- Merge the crystal glass variant into soft and faint the dome sheen for glare-free dark faces
- Drop the crystal capture and table row from the README glass section
- Document the compass needle style, dial rose layers and parked outline/presets in the README
- Address review: prettier formatting, rotating-id guard, rose description copy
- Add Compass needle style, compass rose and star finish selects with showIf gating
- Wire the compass needle and dial rose into gauge rendering with south-color override
- Render the compass needle (two-tone kites, dome pivot) and dial rose star/letters
- Note in the Needle Style option help that markers are ignored in Industrial
- Optimize committed screenshot PNGs with pngquant (2.2MB -> 540KB) and require it for new captures
- Document the industrial needle style and the hub cap metal rule in the README
- Wire the needle style option into gauge rendering; classic stays the default
- Render the industrial needle: tapered blade, spade tail, metal hub cap
- Add the needleStyle select (Classic/Industrial) to the needle options
- Add face-style palette module with style-owned color tables and override resolution
- Register the faceStyle select (None/Depth/Vintage/Chrome/VU) in the options editor
- Render face styles behind the gauge; styled faces replace the threshold background tint
- Add the vu-dark face style: pale labels on a dark dial with amber glow
- Brighten vu-dark minor ticks so they stand out over the threshold bands
- Document face styles, the color-override rule, and depth edge-color behavior in the README
- Add fedropshadow to the cspell dictionary and ignore superpowers scratch docs
- Compare face-style color overrides case-insensitively so re-picked defaults stay unset
- Widen minor ticks on the vu face styles so they read over threshold bands
- Register the Glass select (off/soft/crystal/rim/smoked) over any face style
- Productize the glass overlay renderer with retuned sheen and streak intensity
- Suppress the style sheen when a glass variant is chosen; missing values read as off
- Document the Glass overlay option and its interaction with face styles
- Fall back to off for glass variants outside the shipped set
- Embed face style screenshots in the README Face Styles section
- Historically (learned cutting v2.3.0): the release-please stamper ran only when it
  created the release PR and the release branch could carry a stale changelog, needing
  a manual date stamp after the release; this round's sync+stamp supersedes that
- Clear all 51 osv-scanner findings that blocked the v2.3.0 release build: bump
  12 transitive dependencies within their parents' declared ranges and pin the rest
  via overrides (`dompurify`/`papaparse` are exact-pinned by `@grafana/data`;
  `faye-websocket`+`websocket-driver` pair-fixed for two critical findings;
  `parse5`/`js-cookie`/`basic-ftp` cross-major pins for dev-tooling chains;
  `react-router@6` scoped to 7.x. No 6.x-line fix exists, dev-only exposure,
  the jest suite validates the untested v5-compat pairing)
- Add a local-only Playwright perf baseline (`tests/gauge-perf.spec.ts`): loads a fresh
  dashboard with a single gauge panel, applies 100 seeded random updates via the
  RefreshPicker, and times each full SVG render burst; captures plugin-load, heap/DOM,
  and CPU deltas through CDP as the reference point for render optimizations
- Extend the perf harness with an opt-in CDP profiler mode (`GAUGE_PERF_PROFILE=1`), a
  `GAUGE_PERF_PANEL_OPTIONS` scenario knob, kiosk-emulation knobs (`GAUGE_PERF_CPU_THROTTLE`,
  `GAUGE_PERF_QUERY_DELAY_MS`), a `GAUGE_PERF_UPDATES` run-length knob for function-level
  attribution, animation-aware burst timing, plugin-bundle CPU attribution, and a
  displayed-value check proving intercepted data reaches the rendered gauge
- Fix the needle painting at the wrong angle on first render: the rotation is now baked
  into the initial SVG instead of being applied post-paint by the animation timer, which
  on slow (kiosk) hardware left the needle visibly stuck at the zero angle for several
  frames while the rest of the gauge was already rendered at the correct value

- Cut releases on demand: release-please now runs only on workflow_dispatch
- Sync and stamp the release PR changelog on every dispatch, not only when the PR is created
- Document the dispatch-gated release cycle in AGENTS.md
- No-op the changelog step when release-please proposes no PR (empty output guard)

## v2.3.0 (2026-12-22)

### Maintenance

- Externalize `react/jsx-runtime` for React 19 compatibility
- Bump `grafanaDependency` to `>=12.3.0` (drops Grafana 10.x/11.x support)
- Update CI e2e `grafana-dependency` range to `>=12.3.0`
- Bump `MIN_GRAFANA_FOR_INTERACTIONS` to `12.3.0` in e2e tests
- Add home dashboard with links to all example dashboards
- Fix `GF_DASHBOARDS_DEFAULT_HOME_DASHBOARD_PATH` pointing to missing `panels.json`
- Fix `Test Bury Below Min Value` panel to supply a value below min (-10)
- Set explicit `grafana-dependency: '>=12.3.0'` and `version-resolver-type: plugin-grafana-dependency`
  for the e2e Grafana version matrix in CI
- Run `resolve-versions` in parallel with `build` to reduce e2e wall time
- Remove redundant `sudo apt-get install jq` (pre-installed on ubuntu-latest runners)
- Update `@grafana/create-plugin` scaffold from v6.10.1 to v7.6.0
  - Harden `bundle-stats.yml` contents permission (`write` → `read`)
  - Remove deprecated `tsconfig` `baseUrl`, replace with `paths` (TypeScript 6 compat)
  - Update `ts-node` `module`/`moduleResolution`/`target` to `nodenext`/`nodenext`/`es2022`
- Add words to cspell dictionary
- Ignore `docs/` directory in cspell
- Remove unused cypress hoist pattern from `.npmrc`
- Update GitHub Actions SHA pins: `actions/cache` v5.0.5, `actions/create-github-app-token` v3.2.0,
  `davelosert/vitest-coverage-report-action` v2.12.0, `googleapis/release-please-action` v5.0.0,
  `grafana/plugin-actions/e2e-version` v2.0.0, `grafana/plugin-actions/wait-for-grafana` v1.0.3,
  `pnpm/action-setup` v6.0.8
- Update npm dependencies: `@swc/core` v1.15.33, `@typescript-eslint/*` v8.59.3,
  `@grafana/plugin-e2e` v3.8.0, `@grafana/tsconfig` v2.1.0, `@playwright/test` + `playwright` v1.60.0,
  `semver` v7.8.0, `terser-webpack-plugin` v5.6.0
- Add `concurrency` groups with `cancel-in-progress` to `ci.yml`, `is-compatible.yml`,
  `coverage.yml`, and `bundle-stats.yml`; the group uses
  `github.event.pull_request.number || github.ref` so all of a PR's runs share one
  group (`github.ref` alone is `refs/pull/N/M` and changes on every commit)
- Skip the e2e jobs (`resolve-versions`, `playwright-tests`) in `ci.yml` for Renovate
  PRs (`renovate/*` head branches); the `build` job (typecheck, lint, unit tests,
  package validation) still runs on dependency bumps
- Make the Latest Grafana API compatibility check (`is-compatible.yml`) manual
  (`workflow_dispatch`): it has been continuously red since 2026-10-23 (levitate
  reports `src/module.ts` is incompatible with the latest `@grafana/*` package
  versions) and was consuming ~175 min/month with no signal
- Group all Renovate updates into a single weekly PR (`groupName: "all dependencies"`);
  previously only non-major (patch/minor) updates were grouped, so major updates opened
  individual PRs. Security alerts and lockfile maintenance remain separate.
- Update `@grafana/create-plugin` scaffold from v7.6.0 to v10.2.2
  - Migrate Jest to v30 with `jest-canvas-mock` and an IntersectionObserver stub
  - Update `@grafana/eslint-config` to v10; swap `@stylistic/eslint-plugin-ts` for
    `@stylistic/eslint-plugin`
  - Replace the inline sign script with the `@grafana/sign-plugin` devDependency
  - Replace `eslint-webpack-plugin` with `diagnostics-webpack-plugin`
- Bump `packageManager` to `pnpm@12.30.1` and move pnpm settings to `pnpm-workspace.yaml`
  (pnpm 11+ ignores `.npmrc`): allow exotic subdependencies for `@grafana/ui`'s
  `react-data-grid` git dependency, hoist patterns, and `allowBuilds` decisions;
  restore the `immutable` and `serialize-javascript` CVE overrides there as well
- Remove unused `tsc`, `yarn`, and `pnpm` dependencies (the deprecated `tsc` stub
  shadowed the real TypeScript compiler binary in `node_modules/.bin`)
- Bump `grafana/plugin-actions/e2e-version` pin to v4.0.1 (Grafana OSS images);
  drop the `skip-grafana-react-19-preview-image` input it no longer declares
- Update AGENTS.md: e2e image matrix description and pnpm settings location
- Remove legacy `.npmrc`: pnpm 12 ignores the rc file, and the hoist patterns
  it carried now live in `pnpm-workspace.yaml`
- Bump `@playwright/test` + `playwright` to v1.66.1: GitHub's `ubuntu-latest`
  runners moved to Ubuntu 26.04, which Playwright ≤1.60 cannot install Chromium
  on (microsoft/playwright#40117, support added in 1.61)
- Default the local Docker Grafana version to 12.4.17 in `docker-compose.yaml`
  (the `.config/` base default 12.2.0 is below the plugin's `>=12.3.0` Grafana
  dependency); CI still pins the version per matrix entry via `GRAFANA_VERSION`
- Ignore Playwright `test-results/` and `playwright-report/` output directories
- Fix e2e option-switch locators for Grafana 13: the `label[for]` id convention
  dropped the plugin-id prefix (12.x `<plugin-id>-<path>`, 13.x bare `<path>`);
  match switches by option name text instead. Verified locally against Grafana
  12.4.17 and 13.4.0
- Correct the stale `grafanaDependency` value in AGENTS.md (`>=10.0.0` → `>=12.3.0`)
- Bump GitHub Actions pins across all workflows to their latest releases,
  including majors (checkout v7, setup-node v7, cache v6, setup-go v7,
  golangci-lint-action v10, build-plugin v2, create-plugin-update v3); release
  notes verified as runtime/ESM changes with unchanged action inputs
- Run CI on Node 26 (`.nvmrc`, `ci.yml`, `is-compatible.yml`) to match `mise.toml`
- Refresh the AGENTS.md workflow table: drop removed workflows, correct triggers
- Scope the release-please App token permissions and add `persist-credentials: false`
  to the is-compatible checkout (clears the two new zizmor code-scanning alerts)
- Remove the dead commented-out gh-pages publish-report job from `ci.yml`; its
  `deploy-report-pages` pin references a tag that no longer exists upstream

## v2.2.0 (2026-04-21)

### Bug Fixes (Rendering and Migration)

- Fix `for...in` iterating array indices instead of values in
  `renderMajorTickLabels`, causing incorrect `maxLabelLength` calculation
  for font scaling
- Fix falsy-zero bug where `displayValue` of `0` skipped threshold
  coloring in `renderCircleGroup`, `valueColor`, and `titleColor`
  (use strict `!== null` check matching the `number | null` type)
- Add React `key` props to threshold band elements to fix missing key
  warnings and prevent incorrect reconciliation
- Fix `migrateTickMaps` missing `enabled` field in return value
- Fix marker shape migration assigning `MarkerType` object to `string`
  field (now correctly extracts `.name`)
- Fix browser hang when gauge max value is very large (e.g., 6 billion)
  by lowering tick cap from 500 to 100, adding an iteration guard to
  prevent runaway loops, and auto-calculating tick spacing when the
  user changes min/max values (fixes #63)
- Fix threshold band angular misalignment with gauge ticks when using
  non-default `zeroTickAngle`/`maxTickAngle` values; the `drawBand`
  rotation is now computed as `2 * zeroTickAngle + 180` instead of
  being hardcoded to `maxTickAngle` (fixes #109)
- Fix Needle Length Stem ignoring decimal values by changing
  `integer: true` to `integer: false` (fixes #110)

### Type Safety

- Replace `any` type on `dToR` parameter with `number`
- Replace `any` types on `panelHeight`/`panelWidth` with `number`
- Add `AngularPanelProperties` interface and `AngularPanel` type for
  migration code, eliminating all 38 `@ts-ignore` suppressions
- Add `AngularFieldConfig` interface for angular fieldConfig migration
- Type `migrateValueAndRangeMaps` parameter (was `any`)
- Replace `return {} as any` with `return {}` in `PanelMigrationHandler`

### Code Quality

- Remove all `eslint-disable` comments from `src/` by inlining
  `getValues` into `useMemo` and narrowing dependency arrays
- Increase tick label gap from 1.0x to 1.3x font size for better
  spacing with unit-formatted labels

### Cleanup

- Remove unused `GaugeModel` interface
- Remove commented-out `MarkerStartShapes`/`MarkerEndShapes` arrays
- Remove unused `GaugePresetOptions` imports and commented-out preset block
- Remove unused `PanelChangedHandler` export
- Remove unused `React` import in `needle_utils.tsx`
- Remove unexposed `needleLengthNegCalc` from `useGaugeDimensions` return

### Testing

- Add 34 migration tests covering `convertOperators`, `migrateTickMaps`,
  `migrateFieldConfig`, `migrateValueAndRangeMaps`, `migrateDefaults`,
  and full `PanelMigrationHandler` integration (threshold migration with
  custom/default colors, format migration, angular property cleanup)
- Migration tests: 4 → 38, total suite: 200 → 234

### Build & Config

- Update `.config/` scaffolding from latest `@grafana/create-plugin`
- Move shared bundler utilities (`constants.ts`, `utils.ts`) to `.config/bundler/`
- Centralize webpack copy patterns into `.config/bundler/copyFiles.ts`
- Add `react/jsx-runtime` and `react/jsx-dev-runtime` to externals for React 19 compatibility
- Add `eslint.config.mjs` scaffolding header and update README with flat config example
- Add `mise.toml` for Node.js version pinning (24.14.1)
- Add AGENTS instructions, e2e testing guide, and build/validate skills
- Change `grafanaDependency` to `>=10.0.0` with no upper limit

### CI

- Replace reusable `grafana/plugin-ci-workflows@v7` with inline workflow
  (build, lint, typecheck, unit tests, Playwright e2e with Grafana version matrix)
- Enable Playwright report artifact uploading
- Bump `grafana/plugin-actions/build-plugin` v1.0.2 → v1.2.0
- Bump `grafana/plugin-actions/e2e-version` v1.1.2 → v1.2.1
- Bump `magefile/mage-action` v3.1.0 → v4.0.0
- Bump `actions/upload-artifact` v6 → v7, `actions/download-artifact` v7 → v8
- Bump `actions/github-script` v8.0.0 → v9.0.0
- Bump `tj-actions/changed-files` v47 → v47.0.6 in `pr-files.yml`
- Include `grafana-dev` image in the e2e version matrix
  (`skip-grafana-dev-image: false` in `ci.yml`)
- Remove `master` branch references, pin actions to version tags
- Clean up scaffolding comments in release.yml
- Replace Dependabot with Renovate: add `renovate.json` with weekly
  Monday schedule, grouped non-major dev/prod bumps, vulnerability
  alerts, `lockFileMaintenance`, a rule blocking `@grafana/**@13.x`
  (pending `grafanaDependency` upper-bound bump), and a rule pinning
  `@types/node` below v25 to match `engines.node >= 24`
- Remove `.github/dependabot.yml` (superseded by Renovate)
- Add `.github/workflows/lint-actions.yml`. It runs `actionlint` and
  `zizmor` on PRs and pushes to `main` that touch `.github/workflows/**`
- Grant `security-events: write` and `actions: read` to the `zizmor` job
  in `lint-actions.yml` so `zizmorcore/zizmor-action` can upload its
  SARIF report via `github/codeql-action/upload-sarif`
  (previously failed on `main` with "Resource not accessible by
  integration")
- Fix actionlint findings surfaced by the new workflow:
  - Quote `$GITHUB_OUTPUT`, `$PWD`, and metadata vars in `ci.yml`
    (SC2086); drop useless `cat` and consolidate `>>` redirects in
    the `Get plugin metadata` step (SC2002, SC2129, SC2155)
  - Quote `$GITHUB_OUTPUT` in `is-compatible.yml` and collapse the
    folded-scalar `run:` into a plain block
  - Replace `ubuntu-x64-small` runner label with `ubuntu-latest` in
    `version-bump-changelog.yml` (scaffolding leftover; this repo is
    not on Grafana Labs self-hosted runners)
- Pin all third-party GitHub Actions to full-length commit SHAs with a
  trailing version comment (required by `zizmor`). Covers every
  `uses:` across `ci.yml`, `bundle-stats.yml`, `coverage.yml`,
  `cp-update.yml`, `is-compatible.yml`, `pr-files.yml`,
  `release-please.yml`, `release.yml`, and
  `version-bump-changelog.yml`

### Docs

- Update `AGENTS.md` Action Pinning rule: require full-length commit
  SHAs with a trailing version comment (was: version tags). Reflects
  the `zizmor`-enforced policy.
- Restructure `AGENTS.md` around the
  [TheRealSeanDonahoe/agents-md](https://github.com/TheRealSeanDonahoe/agents-md)
  template. Sections 0–9 (non-negotiables, simplicity, surgical changes,
  goal-driven execution, tool use, session hygiene, communication style,
  ask-vs-proceed, self-improvement) and sections 11–12 follow upstream;
  all prior project-specific content (stack, commands, layout,
  conventions, forbidden) now lives under Section 10. Every line now
  wraps at 120 chars, so the repo's `.markdownlint.yaml` rule applies
  cleanly (no per-file `MD013` disable needed).
- `cspell.config.json`: add proper names and tool names referenced in
  the new template (`Andrej`, `Cherny`, `Donahoe`, `IJFW`, `Karpathy`,
  `cking`, `importme`, `negotiables`, `zizmor`).
- Add an **E2E targeting** subsection to `AGENTS.md` §10 Testing:
  - Ours → `data-testid`.
  - Grafana option builder ≥ 11.0.0 →
    `selectors.components.PanelEditor.OptionsPane.fieldInput(<label>)`
    via `@grafana/plugin-e2e`.
  - Grafana option builder ≥ 12.0.0 → also
    `label[for="<plugin-id>-<option-path>"]` with `.first()`. Do **not**
    use this below Grafana 12. Confirmed failing on 10.0.13 / 10.2.9 /
    11.1.13 / 11.5.10 in PR #173 CI.
  - Always gate edit-mode interaction tests on a `grafanaVersion` floor
    via `test.skip` in a describe-level `beforeEach`. Panel-editor
    chrome diverges across majors. This repo's current floor is 12.0.0.
  - Always verify on the matrix floor (not just `pnpm server`'s default
    image) before declaring a locator stable.

### New Features

- Add `computeTickSpacing` utility that calculates human-friendly
  ("nice number") tick intervals for any value range
- Auto-fill tick spacing when min/max values change in the panel editor,
  only when the new range would exceed the 100-tick limit (preserves
  user-configured spacing otherwise)
- Show warning icon with tooltip when tick count is clamped, including
  suggested spacing values
- Use `@grafana/ui` `Input` component in `RangeEditor` for theme
  consistency
- Sync `RangeEditor` local state when external value prop changes
  (undo/reset)
- Add "Show Value on Gauge" toggle to hide/show the numeric value
  display (fixes #101)
- Add "Show Tick Labels" toggle to hide/show the tick mark labels
  (fixes #101)
- Add "Wrap Values to Range" option under Limits for compass-style
  gauges; normalizes out-of-range values using modulo arithmetic
  (e.g., -90 becomes 270 for a 0-360 range) (related to #13)
- Remove hardcoded decimals default of 2; now uses Grafana's auto
- Add provisioned compass dashboard for testing
- Add "Format Tick Labels with Unit" option under Gauge Readings;
  formats tick labels using the configured unit and decimals
  (e.g., 100000000 displays as "100 MB/s") (related to #57)

### Panel Editor UX

- Rename "Show title" to "Show Display Name on Gauge" and move above
  Stat in Standard options
- Rename "Title Font/Size" to "Display Name Font/Size"
- Rename "Title Y-Offset" to "Display Name Y-Offset (Vertical)"
- Rename "Value Y-Offset" to "Value Y-Offset (Vertical)"
- Reorder font settings: Display Name, Value, Tick Label
- Add inline description to Tick Maps editor section
- Fix `needleCrossLimitDegrees` default (10 → 5) to match description
- Increase vertical spacing between display name and value labels

### Testing Infrastructure

- Suppress jsdom SVG tag warnings (`<path>`, `<marker>`, `<defs>`) in
  test output via `jest-setup.js` console filter
- Suppress i18next promotional banner in test output

### E2E Fixes

- Rewrite `tests/grafana-version.spec.ts` to read the Grafana version
  from the `grafanaVersion` fixture in `@grafana/plugin-e2e` (which
  reads `window.grafanaBootData.settings.buildInfo.version`) instead
  of clicking the Help toolbar button. Avoids the Grafana 13.x /
  React 19 preview portal overlay that intercepted the click and
  timed out the test (fixes #164).
- Add plugin-level smoke test `tests/gauge-smoke.spec.ts` plus a
  provisioned dashboard `provisioning/dashboards/dashboards/D3Gauge-Smoke.json`.
  The test navigates to the provisioned `Smoke Gauge` panel (uid
  `briangann-gauge-smoke`), waits for the gauge SVG to become visible,
  and asserts the render output (multiple `<path>` elements and at least
  one `<text>` label). The panel is located via `getPanelById(1)` and
  the gauge SVG is disambiguated from the panel-header icon by its
  `viewBox="0,0,…"` attribute.
- Add panel-level interaction test `tests/gauge-interactions.spec.ts`
  covering three edit-mode flows:
  1. `Show Value on Gauge` toggle drops the text-element count when the
     value label is hidden and returns it when toggled back on.
  2. `Show Threshold Band On Gauge` toggle drops the path-element count
     when the three bands are hidden and returns it when toggled back on.
  3. Tick maps: clicking `Add Tick Map`, entering value `50` + text
     `HALF`, and asserting the gauge renders a `<text>` with `HALF` in
     place of the `50` tick label.
     Tests skip on Grafana `<12.0.0`. The panel-editor chrome (options
     group aria-labels, option-id `label[for]` attributes) only
     stabilizes around Grafana 12. The `gauge-smoke.spec.ts` render check
     keeps coverage for 10.x / 11.x.

### Testing (interaction coverage)

- Add `data-testid="tickmap-add-button"` on the `Add Tick Map` button
  in `TickMapEditor` and `data-testid="tickmap-value-input-<order>"` /
  `data-testid="tickmap-text-input-<order>"` on the Value and Text
  inputs in `TickMapItem`, so the tick-maps interaction test can
  target them without relying on Grafana-generated class names.

### E2E Testing

- Add Playwright config with `@grafana/plugin-e2e` auth and Chromium project
- Add `tests/grafana-version.spec.ts` smoke test
- Replace Cypress e2e scripts with `playwright test`
- Add `@playwright/test` and `@grafana/plugin-e2e` dev dependencies

### Docker & Provisioning

- Rewrite `docker-compose.yaml` with healthcheck, port mapping, volume mounts
- Add provisioning dashboards, datasource, and provider configs

### Plugin Compatibility

- Bump `grafanaDependency` from `>=9.3.16` to `>=10 <=13.0`
- Remove deprecated `grafanaVersion` field

### Dependencies

- `@testing-library/react` 14.0.0 → 15.0.7 (fixes `ReactDOMTestUtils.act` warnings)
- `@grafana/eslint-config` 8.2.0 → 9.0.0
- `@stylistic/eslint-plugin-ts` 2.13.0 → 4.4.1
- `@types/node` 20.19.37 → 24.x (pinned to match `engines.node >= 24`;
  do not drift to 25 while the engine floor is 24)
- `cspell` 7.3.8 → 10.0.0
- `eslint-config-prettier` 8.10.2 → 10.1.8
- `eslint-plugin-jsdoc` 51.4.1 → 62.9.0
- `eslint-plugin-react-hooks` 5.2.0 → 7.0.1 (held at 7.0.1 via `~` range;
  7.1.x adds `react-hooks/immutability` rule that requires code changes
  in `GaugePanel.tsx`, tracked separately)
- `glob` 10.5.0 → 13.0.6
- `@grafana/plugin-e2e` 3.4.12 → 3.5.1
- `@swc/core` 1.15.24 → 1.15.30
- `@typescript-eslint/eslint-plugin` 8.58.1 → 8.59.0
- `@typescript-eslint/parser` 8.58.1 → 8.59.0
- `webpack` 5.106.0 → 5.106.2
- `uuid` 13.0.0 → 14.0.0 (drops Node 18 support, expects global `crypto`;
  safe under `engines.node >= 24`)
- Remove deprecated `@types/glob` (glob 13 ships own types)

### Refactor

- Replace needle `useRef` with `useId()` + DOM id lookup
  (fixes `react-hooks/refs` lint error from `eslint-plugin-react-hooks@7`,
  gives each gauge instance a unique needle id for multi-panel dashboards)

## v2.0.4 (unreleased)

### Bug Fixes

- Fixed needle animation jumping instead of smoothly transitioning between values
- Replaced two-effect state-based animation with single-effect ref-based pattern
- Clamped values now animate to the limit instead of snapping instantly
- Needle stays buried when consecutive values exceed limits, animates back when value returns in range
- Removed deprecated `collapsible` and `heading` props from TickMaps editor
- Fixed `getNeedleAngleMaximum` to use `maxNeedleAngle` instead of `maxTickAngle`
  for non-buried needle clamping
- Fixed `renderThresholdBands` crash when thresholds are undefined
- Fixed browser hard-lock when using fractional or zero tick spacing values (#114)
- Added safety cap of 500 maximum ticks to prevent runaway computation
- Fixed floating-point comparison for minor/major tick overlap detection

### Performance

- Share a single memoized `valueScale` (d3 `scaleLinear`) across hooks instead of
  creating three independent instances
- Reuse d3 `line()` generator instead of recreating per tick
- Pre-compute tick path strings in `useTickComputations` (skip recomputation on
  value-only updates)
- Memoize metrics computation, SVG dimensions, and font size calculations in GaugePanel
- Memoize all SVG creation functions (circles, ticks, labels, needle, thresholds) in Gauge
- Add stable React keys for tick mark elements
- Narrow `useEffect` dependency arrays to prevent unnecessary re-renders
- Memoize `createNeedleMarkers` in Gauge to avoid recreating SVG defs on every render
- Memoize `gaugeRadiusCalc` and inline dimension styles in GaugePanel

### Features

- Allow fractional tick spacing (e.g., 0.1 Hz) in panel editor for minor and major ticks (#114)

### Refactoring

- Extract render functions to `gauge_render.tsx`, styles to `gauge_styles.ts`
- Extract custom hooks: `useNeedleAnimation`, `useTickComputations`, `useGaugeDimensions`
- Remove all `eslint-disable react-hooks/exhaustive-deps` comments from Gauge component
- Simplify GaugePanel: remove dead code, use prop spread, extract styles
- Organize Gauge files into dedicated `src/components/Gauge/` folder
- Remove unused `margin` state variable
- Consolidate `useGaugeDimensions` from useState+useEffect to single useMemo
- Type all `TickMapItemProps` callbacks (remove `any` types) and remove unused `enabled`/`context` props
- Rewrite `TickMapItem` as a controlled component (remove duplicate local state)
- Consolidate `TickMapEditor` state: merge parallel `isOpen` array into `TickMapItemTracker`
- Replace in-place `arrayMove` mutation with immutable `swapItems`/`reorder` helpers
- Wrap all `TickMapEditor` callbacks in `useCallback`

### Tests

- Added unit tests for `utils.tsx`, `gauge_render.tsx`, `useGaugeDimensions`,
  `useNeedleAnimation`, `useTickComputations`, `GaugePanel`, `Gauge`,
  `TickMapItem`, and `TickMapEditor`
- Restructured `renderThresholdBands` tests with nested describes for early
  returns, 2-step, 3+ step, and Infinity threshold scenarios
- Added edge case tests for `needle_utils` cross-limit clamping branches
- 181 tests across 12 suites

## v2.0.3 - 2026-04-01

- Updated pnpm/action-setup from v4 to v5
- Updated magefile/mage-action from v3.1.0 to v4.0.0
- Aligned release workflow Node version to 24
- Changed release workflow Go version to use go.mod instead of hardcoded v1.21
- Upgraded @grafana/data, i18n, runtime, schema, ui from 12.4.1 to 12.4.2
- Upgraded minor/patch dependencies (@babel/core, @swc/core, @swc/helpers, @swc/jest, swc-loader,
  @types/lodash, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, css-loader,
  eslint-config-prettier, eslint-webpack-plugin, glob, semver, terser-webpack-plugin, webpack)
- Upgraded sass from 1.63.2 to 1.98.0
- Upgraded sass-loader from 13.3.1 to 13.3.3
- Upgraded typescript from 5.5.4 to 5.9.3
- Upgraded uuid from 9.x to 13.0.0, removed @types/uuid (types now bundled)

## v2.0.2 - 2026-03-16

- Removed suggestions supplier
- Upgraded GitHub Actions to latest versions across all workflows
- Renamed CLAUDE.md to AGENTS.md
- Upgraded minor/patch dependencies (@emotion/css, tslib, d3, @testing-library/jest-dom, @types/d3-scale, @grafana packages)

## v2.0.1 - 2023-11-13

- Fix font sizing during migrations
- Autoscales font according to gauge size

## v2.0.0 - 2023-10-20

- Rewritten from Angular to React
- NEW: Needle Width can now be specified
- NEW: Thresholds now use the standard Grafana threshold mechanics
- NEW: Needle can optionally exceed the tick mark (min and max) to show values
  that are outside of limits
- NEW: Needle Center can use all marker types, with arrow-inverse added to options
- Switched to `pnpm`

## v0.0.9 - 2021-04-21

- Add option to display needle arrow
- Update packages

## v0.0.8 - 2020-10-26

- Signed Plugin!
- Updated build process

## v0.0.7 - 2020-04-18

- Fixes
  - Update to typescript and using standardized build process.
  - Simplified value display

## v0.0.1

- Initial commit
