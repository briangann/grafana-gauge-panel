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
for a panel that has never applied one. Picking a preset rewrites the bundled options and
returns the selector to that base. The chip beside the selector reports divergence:
**Preset default** while the panel still matches the base look, **Modified** once any bundled
option differs, with a **Reset** button that re-applies the base preset.

Presets that do not set the **Glass** option follow your Grafana theme: cream dials get
smoked glass on a light UI, dark dials get rim glass on a dark UI. A preset that sets
**Glass** keeps that value in every theme.

## The presets

| Preset                                    | Look                                                          |
| ----------------------------------------- | ------------------------------------------------------------- |
| [Flat classic](#flat-classic)             | The default look: no face treatment, no glass, classic needle |
| [Depth polished](#depth-polished)         | Depth face style                                              |
| [Chrome automotive](#chrome-automotive)   | Chrome face style                                             |
| [Vintage panel](#vintage-panel)           | Vintage face style                                            |
| [Vintage smoked](#vintage-smoked)         | Vintage face style with smoked glass                          |
| [VU backlit](#vu-backlit)                 | VU face style                                                 |
| [VU dark dial](#vu-dark-dial)             | VU dark face style                                            |
| [VU dark rim](#vu-dark-rim)               | VU dark face style with rim glass                             |
| [VU dark smoked](#vu-dark-smoked)         | VU dark face style with smoked glass                          |
| [Industrial](#industrial)                 | Industrial needle with metal hub cap                          |
| [Compass](#compass)                       | Compass needle with a cardinal dial rose                      |
| [VU dark industrial](#vu-dark-industrial) | Industrial needle on the VU dark dial                         |
| [VU dark compass](#vu-dark-compass)       | Compass needle on the VU dark dial with cardinal rose         |
| [VU compass](#vu-compass)                 | VU face style with the compass needle and cardinal rose       |

## Gallery

Each preset as shipped, captured at the standard panel crop. The table above links to each
entry; the compass entries use a contrasting rose and tick color so the rose reads against the
blue compass needle.

### Flat classic

![Flat classic](img/preset-flat.png)

### Depth polished

![Depth polished](img/preset-depth.png)

### Chrome automotive

![Chrome automotive](img/preset-chrome.png)

### Vintage panel

![Vintage panel](img/preset-vintage.png)

### Vintage smoked

![Vintage smoked](img/preset-vintage-smoked.png)

### VU backlit

![VU backlit](img/preset-vu.png)

### VU dark dial

![VU dark dial](img/preset-vu-dark.png)

### VU dark rim

![VU dark rim](img/preset-vu-dark-rim.png)

### VU dark smoked

![VU dark smoked](img/preset-vu-dark-smoked.png)

### Industrial

![Industrial](img/preset-industrial.png)

### Compass

![Compass](img/preset-compass.png)

### VU dark industrial

![VU dark industrial](img/preset-vu-dark-industrial.png)

### VU dark compass

![VU dark compass](img/preset-vu-dark-compass.png)

### VU compass

![VU compass](img/preset-vu-compass.png)
