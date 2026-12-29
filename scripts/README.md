# Screenshot capture scripts

Reproduces the preset gallery and threshold-band showcase screenshots published in
`catalog-docs/img/`.

## Prerequisites

- `pnpm install`
- Build the plugin so `dist/` is mounted into Grafana: `pnpm build` (or `pnpm dev` in watch mode)
- `pnpm server` (docker compose). Provisioning loads
  `provisioning/dashboards/dashboards/D3Gauge-PresetGallery.json` and the testdata datasource
  automatically; no manual dashboard import needed.
- `pngquant` for the quantize step below (`sudo port install pngquant` on macOS)

## Capture

```bash
pnpm capture:gallery # writes raw PNGs to scratch/gallery/ (gitignored)
```

Each panel gets a distinct two-decimal value from the testdata `csv_metric_values` scenario, so
captures are deterministic: rerunning the script reproduces the same needle positions and values.

## Quantize and install

Docs images are committed quantized (repo convention):

```bash
for f in scratch/gallery/preset-*.png; do
  pngquant --quality=65-85 --speed 1 --force --output "catalog-docs/img/$(basename "$f")" "$f"
done
```

## Threshold-band showcase

`provisioning/dashboards/dashboards/D3Gauge-ThresholdBands.json` feeds
`scripts/capture-threshold-bands.mjs` (`pnpm capture:bands`), which writes
`scratch/bands/band-*.png`. Quantize and install the same way:

```bash
for f in scratch/bands/band-*.png; do
  pngquant --quality=65-85 --speed 1 --force --output "catalog-docs/img/$(basename "$f")" "$f"
done
```

## Notes

- Panel titles are the capture selectors (`h2:text-is(...)`). Keep the dashboard panel titles and
  the target list in `capture-preset-gallery.mjs` in sync.
- The script logs each panel's rendered value; all fourteen values must stay distinct.
- `GRAFANA_URL` and `OUT_DIR` environment variables override the defaults
  (`http://localhost:3000` and `scratch/gallery/`).
- The script logs in as the dev-instance admin/admin; that credential pair only exists on the
  local docker-compose Grafana, never in production.
