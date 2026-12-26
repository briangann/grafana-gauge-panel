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
for [Grafana](https://www.grafana.com) 12.4+

## Screenshots

### Example gauges

![Default Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-default-settings.png)

![Default Gauge With Threshold](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-gauge-threshold-middle-upper.png)

![Default Gauge With All Thresholds](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/react-threshold-all.png)

![Custom Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/alt-gauge.png)

![Custom Gauge With Limits](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/alt-gauge-limits.png)

![Compass Gauge](https://raw.githubusercontent.com/briangann/grafana-gauge-panel/main/src/screenshots/compass-example.png)

## Documentation

The full option reference, the preset gallery and worked dashboard examples live in the
**Documentation** tab of the [plugin page](https://grafana.com/grafana/plugins/briangann-gauge-panel/)
and under `catalog-docs/` in this repository.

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
