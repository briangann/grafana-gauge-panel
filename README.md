# Grafana Gauge Panel

[![Marketplace](https://img.shields.io/badge/dynamic/json?logo=grafana&color=F47A20&label=marketplace&prefix=v&query=%24.version&url=https%3A%2F%2Fgrafana.com%2Fapi%2Fplugins%2Fbriangann-gauge-panel)](https://grafana.com/grafana/plugins/briangann-gauge-panel)
[![Downloads](https://img.shields.io/badge/dynamic/json?logo=grafana&color=F47A20&label=downloads&query=%24.downloads&url=https%3A%2F%2Fgrafana.com%2Fapi%2Fplugins%2Fbriangann-gauge-panel)](https://grafana.com/grafana/plugins/briangann-gauge-panel)
[![License](https://img.shields.io/github/license/briangann/grafana-gauge-panel)](LICENSE)

[![Twitter Follow](https://img.shields.io/twitter/follow/jepetlefeu.svg?style=social)](https://twitter.com/jepetlefeu)
![Release](https://github.com/briangann/grafana-gauge-panel/actions/workflows/release.yml/badge.svg)
[![Maintainability](https://api.codeclimate.com/v1/badges/1c750faa58c1f7b3c7fa/maintainability)](https://codeclimate.com/github/briangann/grafana-gauge-panel/maintainability)
[![Test Coverage](https://api.codeclimate.com/v1/badges/1c750faa58c1f7b3c7fa/test_coverage)](https://codeclimate.com/github/briangann/grafana-gauge-panel/test_coverage)

[![All Contributors](https://img.shields.io/badge/all_contributors-5-orange.svg?style=flat-square)](#contributors)

This panel plugin provides a [D3-based](https://d3js.org) gauge panel
for [Grafana](https://www.grafana.com) 10.0+

## Screenshots

### Example gauges

![Default Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-default-settings.png)

![Default Gauge With Threshold](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-threshold-middle-upper.png)

![Default Gauge With All Thresholds](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-threshold-all.png)

![Custom Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/alt-gauge.png)

![Custom Gauge With Limits](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/alt-gauge-limits.png)

![Compass Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/compass-example.png)

### Configuration Options

The React port has separated the configuration options into multiple searchable sections and added new features.

#### Presets

![Presets](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/presets-vu-compass.png)

The Presets option applies a curated look in a single pick: face style, glass,
needle style, compass rose and star finish, plus the needle and center
settings, fonts, colors, geometry, angles and markers that define how the dial
reads. Picking rewrites that static vector; data-coupled options — limits,
thresholds and tick maps — keep their current values.

The select always shows a base preset: the one last picked, or **Flat classic**
for a panel that never picked one, including panels loaded from older
dashboards. A chip beside the select reads **Preset default** while the panel
still matches the preset look, or **Modified** with a Reset button once any
bundled option diverges; Reset re-applies the preset.

Off-glass presets tune glass for the dashboard theme at apply time: cream dials
pick smoked glass on a light UI, dark dials pick rim glass on a dark UI, and
the opposite theme leaves glass off. Presets that already choose rim or smoked
glass keep that choice in every theme. A panel applied under one theme can read
Modified on the other until the preset is picked again.

| Preset            | Face style | Glass  | Needle     | Rose     |
| ----------------- | ---------- | ------ | ---------- | -------- |
| Flat classic      | none       | off    | classic    | off      |
| Depth polished    | depth      | off    | classic    | off      |
| Chrome automotive | chrome     | off    | classic    | off      |
| VU dark dial      | vu-dark    | off    | classic    | off      |
| VU dark + rim     | vu-dark    | rim    | classic    | off      |
| VU dark + smoked  | vu-dark    | smoked | classic    | off      |
| Industrial        | none       | off    | industrial | off      |
| Compass           | none       | off    | compass    | cardinal |
| Vintage panel     | vintage    | off    | classic    | off      |
| Vintage smoked    | vintage    | smoked | classic    | off      |
| VU backlit        | vu         | off    | classic    | off      |
| VU compass        | vu         | off    | compass    | cardinal |

Star finish is `solid` in every preset; the two-tone star stays a manual pick
afterwards. The table lists the identity axes; each preset also carries the
full static vector described above.

#### Standard Options

![Standard Options](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-standard-options.png)

| Option                       | Description                                                               |
| ---------------------------- | ------------------------------------------------------------------------- |
| Show Display Name on Gauge   | Show the field or series name above the value on the gauge                |
| Show Value on Gauge          | Show the numeric value on the gauge                                       |
| Show Tick Labels             | Show numeric labels next to the major ticks                               |
| Stat                         | The statistic to be displayed on the gauge                                |
| Unit                         | A unit for the value displayed. This will be used to abbreviate as needed |
| Decimals                     | Maximum number of decimals to display if any are required                 |

#### Font Settings

![Font Settings](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-font-settings.png)

| Option                  | Description                                          |
| ----------------------- | ---------------------------------------------------- |
| Display Name Font       | Font used for the display name shown above the value |
| Display Name Font Size  | Font size of the display name                        |
| Value Font              | Font to be used on the value displayed               |
| Value Font Size         | Font size for the value displayed                    |
| Tick Label Font         | Font to be used on the tick labels                   |
| Tick Label Font Size    | Font size to be used for the tick labels             |

#### Needle Options

![Needle Options](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-needle-options.png)

| Option                     | Description                                                                 |
| -------------------------- | --------------------------------------------------------------------------- |
| Needle Style               | Classic stroked, Industrial blade, or two-tone Compass needle with rose     |
| Animate Needle Transition  | Enables needle animation between values                                     |
| Transition Speed (MS)      | When animation is enabled, set how fast the transition occurs               |
| Allow Crossing Limits      | Enable this to allow the needle to go below and above the limit             |
| Needle Cross Limit Degrees | When crossing limits is enabled, this sets the degrees that can be exceeded |
| Needle Width               | Specifies the width of the needle                                           |
| Show End Marker            | This will create a marker at the end of the needle of the specified shape   |
| Show Start Marker          | This will create a marker at the start of the needle of the specified shape |

The `Needle Style` option switches the needle silhouette. Classic is the stroked
needle with optional end/start markers. Industrial replaces it with a filled
tapered blade, a spade counterweight tail, and a domed metal hub cap with a dark
center jewel; markers are ignored in Industrial. The cap metal follows the face
style: steel on None, Depth and Chrome, brass on Vintage, VU and VU dark. The
needle color remains owned by the color palette and overrides.

![Industrial Needle](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-needle-industrial.png)

The `Compass` needle style draws the magnetic-compass silhouette: a red-family
north kite and a pale south kite meeting at a domed metal pivot. The dial rose is
independent of the needle: `Compass Rose` layers a bare star, cardinal letters or
intercardinal letters behind the needle, and `Rose Star Finish` paints the star
solid or in two-tone halves. The rose tints from the face style's tick colors and
draws beneath threshold bands and ticks; `Needle South Color` overrides the south
half. End/start markers are ignored in Compass. Outline star finishes and editor
presets are parked.

![Compass Needle](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-needle-compass.png)

When the option `Allow Crossing Limits` is enabled, the needle can exceed
the maximum or minimum limit by the specified degrees. The example below shows a gauge with a limit of 100,
and allows the needle to cross the limit (burying the needle).

![Needle Cross Enabled](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-needle-cross-enabled.png)

#### Limits

![Limits](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-limits.png)

| Option               | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| Minimum Value        | Minimum Value allowed on the face                                  |
| Maximum Value        | Maximum Value allowed on the face                                  |
| Wrap Values to Range | Wrap out-of-range values using modulo arithmetic (for compass)     |

When you change the Minimum or Maximum Value, tick spacing is
automatically recalculated if the new range would produce more than
100 ticks. If the current tick spacing is still within the limit,
your settings are preserved. A warning icon appears on the gauge
when the tick count is clamped, with a tooltip showing suggested
spacing values.

#### Coloring

![Coloring](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-coloring.png)

| Option       | Description                                              |
| ------------ | -------------------------------------------------------- |
| Outer Edge   | Color of the outer edge of the gauge                     |
| Inner (Face) | Color used on the face of the gauge (background of dial) |
| Pivot        | Color of the pivot (center)                              |
| Needle       | Color of the needle                                      |
| Units Label  | Color for label units when displayed                     |
| Tick Label   | Color of values displayed near the tick major sections   |
| Tick Major   | Color of the major ticks (longer lines)                  |
| Tick Minor   | Color of the minor ticks (shorter lines)                 |

#### Face Styles

Face styles change the bezel, dial and lighting treatment behind the gauge.
The style palette owns the tick, label, needle and pivot colors; a color you
change in Coloring overrides the palette for that panel.

| Style   | Treatment                                               |
| ------- | ------------------------------------------------------- |
| None    | Flat face, colors entirely from the Coloring options    |
| Depth   | Polished bezel and face derived from Outer Edge / Inner |
| Vintage | Brass bezel, aged cream dial, soft vignette             |
| Chrome  | Chrome bezel, dark dial, glass highlight                |
| VU      | Backlit meter: warm cream dial, amber glow, glass       |
| VU Dark | Dark dial with pale markings and a stronger amber glow  |

Depth derives its bezel and face gradients from the Outer Edge and Inner
(Face) colors, so it follows the rest of your coloring choices. Styled faces
also replace the threshold background tint, since the styled dial takes the
place of the tinted background.

![Flat face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-flat.png)

![Depth face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-depth.png)

![Vintage face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-vintage.png)

![Chrome face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-chrome.png)

![VU face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-vu.png)

![VU dark face style](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/face-vu-dark.png)

#### Glass Overlay

The Glass option layers a glass treatment over any face style. Choosing a
variant replaces the built-in style sheen, so the dial never gets double-glossed.
Off (the default) keeps each style's own lighting: chrome, vu and vu-dark keep
their sheen, the rest stay bare. The rim and smoked variants carry the effect
on light faces.

| Glass   | Treatment                                              |
| ------- | ------------------------------------------------------ |
| Off     | Style-owned sheen only (chrome/vu/vu-dark), else none  |
| Rim     | Bright ring at the inner edge of the dial              |
| Smoked  | Dark vignette around the dial rim                      |

![Glass rim reflection](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/glass-rim.png)

![Glass smoked tint](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/glass-smoked.png)

#### Radial Customization

Note that many of these settings are very sensitive to the visualization since they are percentages of the radius.
Adjust in small increments to see how they affect the gauge.

![Radial Customization](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-radial-customization.png)

| Option                            | Description                                                             |
| --------------------------------- | ----------------------------------------------------------------------- |
| Radius                            | Specifies size of gauge by radius. Value 0 will auto-scale to fit panel |
| Tickness Gauge Basis              | Scaling for tick, a lower value will autoscale poorly                   |
| Pivot Radius                      | Size of the center pivot, as a percentage of radius                     |
| Value Y-Offset (Vertical)         | Sets a vertical offset to better place the displayed metric             |
| Display Name Y-Offset (Vertical)  | Sets a vertical offset to better place the display name                 |
| Padding                           | Adds space between the ticks and outer edge                             |
| Edge Width                        | Thickness of the circle around the edge, as a percentage of radius      |
| Tick Edge Gap                     | Spacing between ticks and the outer circle, as a percentage of radius   |
| Tick Length Major                 | Length of the major ticks, as a percentage of the gauge radius          |
| Tick Width Major                  | Width of the major ticks in pixels                                      |
| Tick Length Minor                 | Length of the minor ticks, as a percentage of the gauge radius          |
| Tick Width Minor                  | Width of the minor ticks in pixels                                      |
| Needle Tick Gap                   | Spacing between ticks and needle end, as a percentage of gauge radius   |
| Needle Length Stem                | Length of the needle beyond the centre, as a percentage of gauge radius |

#### Gauge Degrees

This is the main section that is used to modify the displayed range on the gauge.

![Gauge Degrees](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-gauge-degrees.png)

| Option            | Description                                          |
| ----------------- | ---------------------------------------------------- |
| Zero Tick Angle   | Angle where the tick value (0) starts (default 60)   |
| Max Tick Angle    | Angle where the tick value ends (default 300)        |
| Zero Needle Angle | Angle where needle is at minimum value (default 40)  |
| Max Needle Angle  | Angle where needle is at maximum value (default 320) |

#### Gauge Readings

![Gauge Readings](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-gauge-readings.png)

| Option                       | Description                                                      |
| ---------------------------- | ---------------------------------------------------------------- |
| Tick Spacing Major           | The numeric spacing of the major increment ticks (minimum 0.001) |
| Tick Spacing Minor           | The numeric spacing of the minor increment ticks (minimum 0.001) |
| Format Tick Labels with Unit | Format tick labels using the configured unit and decimals        |

When **Format Tick Labels with Unit** is enabled, tick labels are
formatted using the unit configured in Standard options (e.g.,
"bytes/sec"). The unit suffix is shown on a second line below the
value on the first tick, last tick, and any tick where the unit
prefix changes (e.g., "KB/s" to "MB/s"). Middle ticks show only
the number for clean alignment.

![Unit Formatting Example 1](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-units-1.png)

![Unit Formatting Example 2](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-units-2.png)

Fractional tick spacing is supported for both major and minor ticks.
This is useful for gauges with narrow ranges where sub-integer precision
is needed (e.g., a frequency gauge spanning 47-52 Hz with 0.1 Hz minor
ticks). Minor ticks that overlap with major tick positions are
automatically hidden.

#### Tick Maps

![Tick Maps](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-tickmaps.png)

Use the `Add Tick Map` button to create a tick map.

A tick map allows you to substitute text for a given value.
Using this option a compass style gauge can be constructed.

| Option | Description                              |
| ------ | ---------------------------------------- |
| Label  | Sets the name of the Tick Map            |
| Value  | Tick value where the text will be placed |
| Text   | Text to be displayed                     |

### Thresholds

Thresholds operate in the same manner as other Grafana plugins.

Dynamic thresholds are supported via Grafana's **Config from query
results** transformation. When thresholds are set dynamically from
query data, they take precedence over the static thresholds configured
in the panel editor.

There are additional display options detailed below.

![Thresholds](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-thresholds.png)

| Option                             | Description                                                              |
| ---------------------------------- | ------------------------------------------------------------------------ |
| Show Threshold Band On Gauge       | Thresholds are displayed as a band on face of gauge along the needle arc |
| Show Lower Range                   | Lower threshold is displayed on band                                     |
| Show Middle Range                  | Middle thresholds are displayed on band                                  |
| Show Upper Range                   | Upper threshold is displayed on band                                     |
| Show Threshold State on Background | Gauge face color changes to state of threshold                           |
| Show Threshold State on Value      | Displayed value color changes to state of threshold                      |
| Show Threshold State on Title      | Displayed title color changes to state of threshold                      |

When the middle and upper threshold option are selected, the gauge will look similar to this:

![Thresholds Middle Upper](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-threshold-settings-middle-upper.png)

The state of the threshold can be displayed as the background color of the gauge.

![Threshold on Face](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-threshold-on-face.png)

The state of the threshold can be displayed on the value of the gauge.

![Threshold on Value](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-threshold-on-value.png)

### Value Mappings

Value Mappings works the same as other Grafana plugins. This allows displaying
alternative text instead of the value based on ranges or regular expressions.

Primarily this is used for `N/A` for `null` data, but can be used to indicate a state.

Ex: For a temperature gauge, a value below 0 could be harmful, or a value above 100
could be harmful to a device. A value mapping could be used to display this as an
urgent message, or simply indicate a "nominal" reading.

![Value Mappings](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-config-value-mappings.png)

---

## Features

- Data operator same as SingleStat panel (avg, sum, current, etc)
- Unit formats same as SingleStat

- Customizable Font size and type for value displayed and ticks
- Animated needle transition (elastic or quadin)
- Adjustable Limits
- All possible color options for gauge components

- Customizable gauge component sizes (needle length, width, tick length, etc)

- Threshold colors displayed on gauge
- Threshold can modify displayed value and background

- Needle animation speed is configurable
- Arbitrary degree gauges now supported (default is from 60 to 320)
- Value text on gauge can now be moved up/down as needed

## Contributing

All contributions are welcome!
See the [CONTRIBUTING.md](https://github.com/briangann/grafana-gauge-panel/blob/main/CONTRIBUTING.md) doc for more information.

## Acknowledgements

This panel is based on the "SingleStat" panel by Grafana, along with large
portions of these excellent D3 examples:

- <https://oliverbinns.com/articles/D3js-gauge/>
- <http://bl.ocks.org/tomerd/1499279>
- <http://bl.ocks.org/dustinlarimer/5888271> Markers!

## Contributors

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/briangann"><img src="https://avatars.githubusercontent.com/u/7364245?v=4" width="100px;" alt="Brian Gann"/><br /><sub><b>Brian Gann</b></sub></a><br /><a href="https://github.com/briangann/grafana-gauge-panel/commits?author=briangann" title="Code">💻</a> <a href="https://github.com/briangann/grafana-gauge-panel/commits?author=briangann" title="Documentation">📖</a> <a href="#maintenance-briangann" title="Maintenance">🚧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/judy-zz"><img src="https://avatars.githubusercontent.com/u/520406?v=4" width="100px;" alt="Clinton Judy"/><br /><sub><b>Clinton Judy</b></sub></a><br /><a href="https://github.com/briangann/grafana-gauge-panel/commits?author=judy-zz" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/DanCech"><img src="https://avatars.githubusercontent.com/u/553006?v=4" width="100px;" alt="Dan Cech"/><br /><sub><b>Dan Cech</b></sub></a><br /><a href="https://github.com/briangann/grafana-gauge-panel/commits?author=DanCech" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/hafkensite"><img src="https://avatars.githubusercontent.com/u/2974074?v=4" width="100px;" alt="Jasper Hafkenscheid"/><br /><sub><b>Jasper Hafkenscheid</b></sub></a><br /><a href="https://github.com/briangann/grafana-gauge-panel/commits?author=hafkensite" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/barskern"><img src="https://avatars.githubusercontent.com/u/15630608?v=4" width="100px;" alt="Ole Martin Ruud"/><br /><sub><b>Ole Martin Ruud</b></sub></a><br /><a href="https://github.com/briangann/grafana-gauge-panel/commits?author=barskern" title="Code">💻</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->
