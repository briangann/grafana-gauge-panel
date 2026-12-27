---
title: Presets
description: 'The finished looks D3 Gauge ships with and how applying them works.'
sidebar_position: 4
---

A preset applies the panel's full static look in one pick: face style, glass overlay, needle
style, dial rose, every bundled color, fonts, geometry and angles. Data-coupled settings are
left alone: limits, thresholds, tick maps, tick spacing, the Stat operator and the field's
unit, decimals and value mappings keep whatever values you have set.

## Choosing a preset

The Preset selector always shows a base preset: the last one you applied, or **Flat classic**
for a panel that has never picked one. Picking a preset rewrites the bundled options and
returns the selector to that base. The chip beside the selector reports divergence:
**Preset default** while the panel still matches the base look, **Modified** once any bundled
option differs, with a **Reset** button that re-applies the base preset.

Bundles that do not name a glass variant follow your Grafana theme: cream dials get smoked
glass on a light UI, dark dials get rim glass on a dark UI. A bundle that names a glass
variant keeps it in every theme.

## The presets

| Preset               | Look                                                          |
| -------------------- | ------------------------------------------------------------- |
| Flat classic         | The default look: no face treatment, no glass, classic needle |
| Depth polished       | Depth face style                                              |
| Chrome automotive    | Chrome face style                                             |
| Vintage panel        | Vintage face style                                            |
| Vintage smoked       | Vintage face style with smoked glass                          |
| VU backlit           | VU face style                                                 |
| VU dark dial         | VU dark face style                                            |
| VU dark + rim        | VU dark face style with rim glass                             |
| VU dark + smoked     | VU dark face style with smoked glass                          |
| Industrial           | Industrial needle with metal hub cap                          |
| Compass              | Compass needle with a cardinal dial rose                      |
| VU dark + industrial | Industrial needle on the VU dark dial                         |
| VU dark + compass    | VU dark dial with the compass needle and cardinal rose        |
| VU compass           | VU face style with the compass needle and cardinal rose       |

## Gallery

![Flat classic face](img/face-flat.png)

![Depth polished face](img/face-depth.png)

![Chrome automotive face](img/face-chrome.png)

![Vintage panel face](img/face-vintage.png)

![VU backlit face](img/face-vu.png)

![VU dark dial face](img/face-vu-dark.png)

![Rim glass overlay](img/glass-rim.png)

![Smoked glass overlay](img/glass-smoked.png)

![Industrial needle](img/react-needle-industrial.png)

![Compass needle with rose](img/react-needle-compass.png)

![Industrial needle on VU dark](img/react-needle-industrial-vu-dark.png)

![Compass needle with rose on VU dark](img/react-needle-compass-vu-dark.png)

![VU compass preset](img/presets-vu-compass.png)
