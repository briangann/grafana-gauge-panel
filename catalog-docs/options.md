---
title: Options
description: 'Every D3 Gauge panel option with its type, default and effect, plus the standard field options the panel reads.'
sidebar_position: 3
---

Everything about the gauge's look and behavior lives in the panel's options pane, grouped
into the sections below. Each row gives the option's type, its default and what it changes
on the dial; where an option only appears in the pane under certain conditions, the
description says so.

## Panel options

### Presets

| Option | Type            | Default        | Description                                                                                              |
| ------ | --------------- | -------------- | -------------------------------------------------------------------------------------------------------- |
| Preset | Preset selector | `Flat classic` | Applies a finished look in one pick: face, glass, needle, rose, colors, fonts, geometry, angles, markers |

### Standard options

| Option                     | Type   | Default      | Description                                                |
| -------------------------- | ------ | ------------ | ---------------------------------------------------------- |
| Show Display Name on Gauge | Toggle | `false`      | Show the field or series name above the value on the gauge |
| Show Value on Gauge        | Toggle | `true`       | Show the numeric value on the gauge                        |
| Show Tick Labels           | Toggle | `true`       | Show numeric labels next to the major ticks                |
| Stat                       | Select | `Mean (avg)` | Statistic to display                                       |
| Face Style                 | Select | `None`       | Physical face treatment: bezel, dial and lighting          |
| Glass                      | Select | `Off`        | Glass overlay layered over any face style                  |

### Font Settings

| Option                 | Type   | Default | Description                                            |
| ---------------------- | ------ | ------- | ------------------------------------------------------ |
| Display Name Font      | Select | `Inter` | Font used for the display name shown above the value   |
| Display Name Font Size | Select | `21`    | Font size of the display name                          |
| Value Font             | Select | `Inter` | The font of the value text, at the bottom of the gauge |
| Value Font Size        | Select | `21`    | Font size of the value                                 |
| Tick Label Font        | Select | `Inter` | The font of the tick labels                            |
| Tick Label Font Size   | Select | `18`    | Font size of the tick labels                           |

### Needle Options

| Option                     | Type   | Default   | Description                                                                                                                                                           |
| -------------------------- | ------ | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Needle Style               | Select | `Classic` | Classic stroked needle, or the Industrial blade with metal hub cap, or the two-tone Compass needle with rose. End/start markers are ignored in Industrial and Compass |
| Compass Rose               | Select | `Off`     | Dial rose behind the needle: bare star, with cardinal or intercardinal letters                                                                                        |
| Rose Star Finish           | Select | `Solid`   | Star point painting: solid fill, or two-tone halves per point. Shown when Compass Rose is not Off                                                                     |
| Animate Needle Transition  | Toggle | `true`    | Animate needle when value changes                                                                                                                                     |
| Transition Speed (MS)      | Number | `100`     | How fast to move the needle when value changes in milliseconds. Shown when Animate Needle Transition is on                                                            |
| Allow Crossing Limits      | Toggle | `true`    | Allow needle to render below and above limits                                                                                                                         |
| Needle Cross Limit Degrees | Number | `5`       | Degrees to cross below and above the minimum and maximum limits. Shown when Allow Crossing Limits is on                                                               |
| Needle Width               | Number | `5`       | Width of the needle                                                                                                                                                   |
| Show End Marker            | Toggle | `false`   | Display a marker at end of needle                                                                                                                                     |
| End Marker Shape           | Select | `arrow`   | Shape used at the end of the needle. Shown when Show End Marker is on                                                                                                 |
| Show Start Marker          | Toggle | `false`   | Display a marker at beginning of needle                                                                                                                               |
| Start Marker Shape         | Select | `circle`  | Shape used at the start of the needle. Shown when Show Start Marker is on                                                                                             |

### Limits

| Option               | Type         | Default | Description                                                                                         |
| -------------------- | ------------ | ------- | --------------------------------------------------------------------------------------------------- |
| Minimum Value        | Range editor | `0`     | Minimum value displayed by the gauge (left side). Changing this auto-adjusts tick spacing.          |
| Maximum Value        | Range editor | `100`   | Maximum value displayed by the gauge (right side). Changing this auto-adjusts tick spacing.         |
| Wrap Values to Range | Toggle       | `false` | Wrap out-of-range values using modulo arithmetic (for example, -90 becomes 270 for a 0-360 compass) |

### Coloring

| Option             | Type         | Default   | Description                                                                |
| ------------------ | ------------ | --------- | -------------------------------------------------------------------------- |
| Outer Edge         | Color picker | `#0099cc` | Color of the outer circle                                                  |
| Inner (Face)       | Color picker | `#ffffff` | Color of the gauge face                                                    |
| Pivot              | Color picker | `#999999` | Color of the central pivot circle                                          |
| Needle             | Color picker | `#0099cc` | Color of the needle                                                        |
| Needle South Color | Color picker | `#a9b0b6` | Color of the compass needle south half. Shown when Needle Style is Compass |
| Units Label        | Color picker | `#000000` | The color of the units text, at the bottom of the gauge                    |
| Tick Label         | Color picker | `#000000` | The color of the tick labels                                               |
| Tick Major         | Color picker | `#0099cc` | Color of the major ticks                                                   |
| Tick Minor         | Color picker | `#000000` | Color of the minor ticks                                                   |

Face styles and presets own some of these colors: applying a face style or preset can
override them until you change them again.

### Radial Customization

| Option                           | Type   | Default | Description                                                                                                |
| -------------------------------- | ------ | ------- | ---------------------------------------------------------------------------------------------------------- |
| Radius                           | Number | `0`     | The radius of the gauge in pixels (0 for autoscaling)                                                      |
| Tickness Gauge Basis             | Number | `200`   | Scaling factor for ticks                                                                                   |
| Pivot Radius                     | Number | `0.1`   | Size of the central 'pivot' circle, on which the needle sits, as a percentage of the gauge radius          |
| Value Y-Offset (Vertical)        | Number | `0`     | Adjusts the displayed value up or down the Y axis. Negative moves up, positive moves down.                 |
| Display Name Y-Offset (Vertical) | Number | `0`     | Adjusts the display name up or down the Y axis. Negative moves up, positive moves down.                    |
| Padding                          | Number | `0.05`  | Padding between gauge radius and the outer circle of the gauge, as a percentage of the gauge radius        |
| Edge Width                       | Number | `0.05`  | The thickness of the circle around the edge of the gauge, as a percentage of the gauge radius              |
| Tick Edge Gap                    | Number | `0.05`  | Spacing between ticks and the outer circle, as a percentage of the gauge radius                            |
| Tick Length Major                | Number | `0.15`  | Length of the major ticks, as a percentage of the gauge radius                                             |
| Tick Width Major                 | Number | `5`     | Width of the major ticks in pixels                                                                         |
| Tick Length Minor                | Number | `0.05`  | Length of the minor ticks, as a percentage of the gauge radius                                             |
| Tick Width Minor                 | Number | `1`     | Width of the minor ticks in pixels                                                                         |
| Needle Tick Gap                  | Number | `0.05`  | Spacing between the ticks and the needle end, as a percentage of the gauge radius                          |
| Needle Length Stem               | Number | `0`     | Length of the needle section extending beyond the centre of the gauge, as a percentage of the gauge radius |

### Gauge Degrees

| Option            | Type   | Default | Description                            |
| ----------------- | ------ | ------- | -------------------------------------- |
| Zero Tick Angle   | Number | `60`    | Angle where the tick value (0) starts  |
| Max Tick Angle    | Number | `300`   | Angle where the tick value ends        |
| Zero Needle Angle | Number | `40`    | Angle where needle is at minimum value |
| Max Needle Angle  | Number | `320`   | Angle where needle is at maximum value |

### Gauge Readings

| Option                       | Type   | Default | Description                                                                                |
| ---------------------------- | ------ | ------- | ------------------------------------------------------------------------------------------ |
| Tick Spacing Minor           | Number | `1`     | The numeric spacing of the minor increment ticks                                           |
| Tick Spacing Major           | Number | `10`    | The numeric spacing of the major increment ticks                                           |
| Format Tick Labels with Unit | Toggle | `false` | Format tick labels using the configured unit (for example, 100000000 displays as 100 MB/s) |

### Tick Maps

| Option    | Type            | Default            | Description                                                                                                     |
| --------- | --------------- | ------------------ | --------------------------------------------------------------------------------------------------------------- |
| Tick Maps | Tick map editor | `{ tickMaps: [] }` | Substitute text for tick values at chosen positions; compass-style dials use tick maps to place cardinal labels |

### Thresholds

| Option                             | Type   | Default | Description                                                                                    |
| ---------------------------------- | ------ | ------- | ---------------------------------------------------------------------------------------------- |
| Show Threshold Band On Gauge       | Toggle | `false` | Thresholds are displayed as a band on the face of the gauge along the needle arc               |
| Show Lower Range                   | Toggle | `true`  | The lower threshold is displayed on the band. Shown when Show Threshold Band On Gauge is on    |
| Show Middle Range                  | Toggle | `true`  | The middle thresholds are displayed on the band. Shown when Show Threshold Band On Gauge is on |
| Show Upper Range                   | Toggle | `true`  | The upper threshold is displayed on the band. Shown when Show Threshold Band On Gauge is on    |
| Show Threshold State on Background | Toggle | `false` | The gauge face color changes to the threshold state color                                      |
| Show Threshold State on Value      | Toggle | `false` | The displayed value color changes to the threshold state color                                 |
| Show Threshold State on Title      | Toggle | `false` | The displayed title color changes to the threshold state color                                 |

## Standard field options

For what each standard option does, refer to [Configure standard options](https://grafana.com/docs/grafana/latest/panels-visualizations/configure-standard-options/).

- **Unit**: the unit the displayed value and tick labels are abbreviated with. Defaults to `short`.
- **Decimals**: the maximum number of decimals shown on the gauge.
- **Mappings**: value mappings, for example replacing `null` with `N/A`.

The panel disables the standard **Color**, **Links**, **Max**, **Min** and **NoValue**
options: the gauge draws its own limits from the Limits options above and colors its state
from thresholds.
