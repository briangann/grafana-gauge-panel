---
title: D3 Gauge
description: 'A D3-based gauge panel for Grafana dashboards, with 14 bundled presets and full control over the dial.'
sidebar_position: 1
---

The D3 Gauge panel lets you put the result of any query on a dial in your Grafana
dashboard, drawn with [D3](https://d3js.org). It behaves like SingleStat: the **Stat**
operator collapses the result to a single value, Mean, Sum, Last and the rest, and units,
decimals and value mappings carry over from the field. What changes is the display. The
value lands on an animated gauge instead of in a text box.

From there the dial is yours to shape. Set the sweep to any range of degrees; the default
is 60 to 320. Restyle the needle, ticks, face and colors, or apply one of the 14 bundled
presets and adjust from there. Thresholds can paint bands on the face or tint the value.
The panel reads time series or table data and requires Grafana 12.4 or later.

## Presets

Each preset applies a complete look in one pick: face style, glass overlay, needle style,
dial rose, colors, fonts and geometry. Your limits, thresholds, tick maps and field
settings keep whatever values you have set.

Six of the 14:

| [Flat classic](./presets.md#flat-classic)             | [Chrome automotive](./presets.md#chrome-automotive)      |
| ----------------------------------------------------- | -------------------------------------------------------- |
| ![Flat classic preset gauge](img/preset-flat.png)     | ![Chrome automotive preset gauge](img/preset-chrome.png) |
| [Vintage panel](./presets.md#vintage-panel)           | [VU backlit](./presets.md#vu-backlit)                    |
| ![Vintage panel preset gauge](img/preset-vintage.png) | ![VU backlit preset gauge](img/preset-vu.png)            |
| [Industrial](./presets.md#industrial)                 | [Compass](./presets.md#compass)                          |
| ![Industrial preset gauge](img/preset-industrial.png) | ![Compass preset gauge](img/preset-compass.png)          |

The [Presets](./presets.md) page has the full gallery and explains how applying a preset
interacts with the options you have already set.

## Documentation

| Page                                    | What it covers                                                     |
| --------------------------------------- | ------------------------------------------------------------------ |
| [Data formats](./data-formats.md)       | The query shapes the panel accepts and how fields map to the gauge |
| [Options](./options.md)                 | Every panel and field option, by category                          |
| [Presets](./presets.md)                 | How presets apply and the full gallery of all 14 looks             |
| [Examples](./examples.md)               | Worked dashboard JSON examples you can paste into a panel          |
| [Troubleshooting](./troubleshooting.md) | Fixes for a gauge that does not render the way you expect          |

If you are new to the panel, start with [Data formats](./data-formats.md) and work through
the pages in sidebar order.
