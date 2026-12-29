---
title: Troubleshooting
description: 'Symptom-by-symptom fixes for the D3 Gauge panel: tick clamping, needle crossing, wrapping and radial geometry.'
sidebar_position: 6
---

When the gauge misbehaves, the cause is typically a setting mismatch: tick spacing,
needle crossing limits, value wrapping or the radial geometry. Each section below names
the symptom, the cause and the option to change. For the data the panel expects, refer to
[Data formats](./data-formats.md).

## A warning icon appears on the gauge

The exclamation-triangle icon means the configured tick spacing would produce more than 100
ticks for the current limit range, so the panel clamped the tick count. Hover the icon for
the suggested major spacing. Resolve it by setting **Tick Spacing Major** (and
**Tick Spacing Minor**) to the suggested values, or by widening the range in the Limits
options.

## The needle extends past the limits

**Allow Crossing Limits** is on by default and lets the needle sweep **Needle Cross Limit
Degrees** beyond the minimum and maximum limit, so values slightly out of range still show
a position. Turn the option off, or set the degrees to `0`, to clamp the needle at the
limits.

## Values wrap around the dial

**Wrap Values to Range** maps out-of-range values with modulo arithmetic: on a 0-360
compass, -90 becomes 270. This is expected for compass dials; disable the option if the
wrap is not what you want.

## Tick and needle proportions look wrong at small sizes

The radial options are percentages of the gauge radius. At **Radius** `0` the gauge
scales itself to fit the panel, and low **Tickness Gauge Basis** values make the ticks
scale poorly. For small panels, set an explicit radius in pixels or raise the tickness
basis.

## Get more detail about an error

For errors in the panel itself, open the developer tools in your browser and check the console.

To inspect the data the panel receives instead, refer to
[Check what your query returns](./data-formats.md#check-what-your-query-returns).

## Get additional help

If this page doesn't solve your problem:

- Open an issue in the [plugin's GitHub repository](https://github.com/briangann/grafana-gauge-panel/issues).
- Search the [Grafana community forums](https://community.grafana.com/).
- If your Grafana Cloud or Grafana Enterprise plan includes support, contact Grafana Support.

When you report an issue, include:

- The Grafana and plugin versions.
- The error message, with sensitive information removed.
- The steps to reproduce the issue.
- The panel options and a sample of the data it shows, with sensitive information removed.
