---
title: Presets
description: 'The finished looks D3 Gauge ships with and how applying them works.'
sidebar_position: 4
---

Presets skip the design work. One pick applies a finished look: face style, glass overlay,
needle style, dial rose, colors, fonts, geometry and angles. Nothing tied to your data
changes: limits, thresholds, tick maps, tick spacing, the **Stat** operator and the field's
unit, decimals and value mappings keep the values you set.

## Choosing a preset

A panel that has never applied a preset starts on **Flat classic**. Pick a look from the
**Preset** selector and the panel applies it; the selector then treats that pick as your
base. The chip beside it reads **Preset default** while the panel still matches the base,
and **Modified** once you change any bundled option. **Reset** re-applies the base.

Presets that do not set the **Glass** option follow your Grafana theme: cream dials get
smoked glass on a light UI, dark dials get rim glass on a dark UI. A preset that sets
**Glass** keeps that value in every theme.

## The presets

All 14 presets in one table. **Look** says what each preset changes on top of the base
look, and the gallery below shows every one as shipped.

| Preset                                      | Look                                                       |
| ------------------------------------------- | ---------------------------------------------------------- |
| [Flat classic](#flat-classic)               | The base look: no face treatment, no glass, classic needle |
| [Depth polished](#depth-polished)           | Depth face treatment                                       |
| [Chrome automotive](#chrome-automotive)     | Chrome face treatment                                      |
| [Vintage panel](#vintage-panel)             | Cream vintage face                                         |
| [Vintage smoked](#vintage-smoked)           | Cream vintage face with smoked glass                       |
| [VU backlit](#vu-backlit)                   | Cream VU face                                              |
| [VU dark dial](#vu-dark-dial)               | Dark VU face                                               |
| [VU dark + rim](#vu-dark-rim)               | Dark VU face with rim glass                                |
| [VU dark + smoked](#vu-dark-smoked)         | Dark VU face with smoked glass                             |
| [Industrial](#industrial)                   | Industrial needle with metal hub cap                       |
| [Compass](#compass)                         | Compass needle with cardinal rose and red major ticks      |
| [VU dark + industrial](#vu-dark-industrial) | Dark VU face with the industrial needle                    |
| [VU dark + compass](#vu-dark-compass)       | Dark VU face with the compass needle and cardinal rose     |
| [VU compass](#vu-compass)                   | Cream VU face with the compass needle and cardinal rose    |

## Gallery

Each preset as shipped, captured at the standard panel crop. The table above links to each
entry.

### Flat classic

![Flat classic preset gauge](img/preset-flat.png)

### Depth polished

![Depth polished preset gauge](img/preset-depth.png)

### Chrome automotive

![Chrome automotive preset gauge](img/preset-chrome.png)

### Vintage panel

![Vintage panel preset gauge](img/preset-vintage.png)

### Vintage smoked

![Vintage smoked preset gauge](img/preset-vintage-smoked.png)

### VU backlit

![VU backlit preset gauge](img/preset-vu.png)

### VU dark dial

![VU dark dial preset gauge](img/preset-vu-dark.png)

### VU dark + rim

![VU dark + rim preset gauge](img/preset-vu-dark-rim.png)

### VU dark + smoked

![VU dark + smoked preset gauge](img/preset-vu-dark-smoked.png)

### Industrial

![Industrial preset gauge](img/preset-industrial.png)

### Compass

![Compass preset gauge](img/preset-compass.png)

Its rose and major ticks are red so they read against the blue compass needle.

### VU dark + industrial

![VU dark + industrial preset gauge](img/preset-vu-dark-industrial.png)

### VU dark + compass

![VU dark + compass preset gauge](img/preset-vu-dark-compass.png)

### VU compass

![VU compass preset gauge](img/preset-vu-compass.png)
