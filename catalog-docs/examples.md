---
title: Examples
description: 'Paste-ready dashboard JSON examples for a default gauge, a compass, unit-formatted ticks and threshold bands.'
sidebar_position: 5
---

Five worked examples, each a dashboard JSON excerpt next to the panel it renders: a bare
default gauge, a compass for wind direction, throughput with unit-formatted ticks, and
threshold bands placed on the upper ranges and then across the dial. The targets use the
built-in test data source, so every excerpt renders as-is; swap in your own query when you
adapt one.

<!-- snippet:use-example-json -->

To use an example, open your dashboard and go to **Dashboard settings** > **JSON Model**. Paste the excerpt into the `panels` array and click **Save changes**.

<!-- /snippet:use-example-json -->

## Basic example

A panel excerpt in dashboard JSON has this shape:

```json
{
  "type": "briangann-gauge-panel",
  "options": {},
  "targets": [
    {
      "refId": "A",
      "scenarioId": "random_walk",
      "min": 0,
      "max": 100
    }
  ]
}
```

The defaults render a 0-100 gauge with tick labels and the value on the face.

![Default gauge](img/react-gauge-default-settings.png)

## Common variations

### Compass for wind direction

This example wraps degrees modulo the 0-360 range, sweeps the full circle and labels the
cardinal and intercardinal points through tick maps.

```json
{
  "type": "briangann-gauge-panel",
  "title": "Compass (Wind Direction)",
  "options": {
    "minValue": 0,
    "maxValue": 360,
    "wrapValues": true,
    "tickSpacingMajor": 45,
    "tickSpacingMinor": 15,
    "zeroTickAngle": 180,
    "maxTickAngle": 540,
    "zeroNeedleAngle": 180,
    "maxNeedleAngle": 540,
    "operatorName": "last",
    "needleLengthNeg": 0.2,
    "markerEndEnabled": true,
    "markerEndShape": "arrow",
    "markerStartEnabled": true,
    "markerStartShape": "square",
    "tickMapConfig": {
      "tickMaps": [
        { "label": "North", "enabled": true, "order": 0, "value": "0", "text": "North" },
        { "label": "NorthEast", "enabled": true, "order": 1, "value": "45", "text": "NE" },
        { "label": "East", "enabled": true, "order": 2, "value": "90", "text": "East" },
        { "label": "SouthEast", "enabled": true, "order": 3, "value": "135", "text": "SE" },
        { "label": "South", "enabled": true, "order": 4, "value": "180", "text": "South" },
        { "label": "SouthWest", "enabled": true, "order": 5, "value": "225", "text": "SW" },
        { "label": "West", "enabled": true, "order": 6, "value": "270", "text": "West" },
        { "label": "NorthWest", "enabled": true, "order": 7, "value": "315", "text": "NW" }
      ]
    }
  },
  "targets": [
    {
      "refId": "A",
      "scenarioId": "random_walk",
      "min": 0,
      "max": 360
    }
  ]
}
```

![Compass gauge](img/compass-example.png)

### Throughput with unit-formatted ticks

Ticks carry the `Bps` unit suffix at the range ends and where the unit prefix changes. The
threshold band shows on the face, and the value takes the threshold color.

```json
{
  "type": "briangann-gauge-panel",
  "options": {
    "showTitle": true,
    "minValue": 0,
    "maxValue": 100000000,
    "tickSpacingMajor": 10000000,
    "tickSpacingMinor": 5000000,
    "formatTickLabelsWithUnit": true,
    "showThresholdBandOnGauge": true,
    "showThresholdStateOnValue": true
  },
  "fieldConfig": {
    "defaults": {
      "unit": "Bps",
      "thresholds": {
        "mode": "absolute",
        "steps": [
          { "color": "green", "value": null },
          { "color": "orange", "value": 50000000 },
          { "color": "red", "value": 80000000 }
        ]
      }
    }
  },
  "targets": [
    {
      "refId": "A",
      "scenarioId": "random_walk"
    }
  ]
}
```

![Throughput gauge with unit-formatted ticks](img/react-gauge-units-1.png)

### Threshold bands on the upper ranges

The band shows only where the thresholds change: no lower-range segment, orange and red
bands at the high end of the scale.

```json
{
  "type": "briangann-gauge-panel",
  "options": {
    "showThresholdBandOnGauge": true,
    "showThresholdBandLowerRange": false
  },
  "fieldConfig": {
    "defaults": {
      "thresholds": {
        "mode": "absolute",
        "steps": [
          { "color": "green", "value": null },
          { "color": "orange", "value": 85 },
          { "color": "red", "value": 95 }
        ]
      }
    }
  },
  "targets": [
    {
      "refId": "A",
      "scenarioId": "random_walk",
      "min": 0,
      "max": 100
    }
  ]
}
```

![Threshold bands on the upper ranges](img/react-gauge-threshold-middle-upper.png)

### Threshold bands in action

Threshold bands follow the field's threshold steps, not the preset, so they are shown here
separately from the preset gallery. The band options work on any face:

```json
{
  "type": "briangann-gauge-panel",
  "options": {
    "showThresholdBandOnGauge": true,
    "showThresholdBandLowerRange": true,
    "showThresholdBandMiddleRange": true,
    "showThresholdBandUpperRange": true,
    "showThresholdStateOnValue": true
  },
  "fieldConfig": {
    "defaults": {
      "unit": "percent",
      "thresholds": {
        "mode": "absolute",
        "steps": [
          { "color": "green", "value": null },
          { "color": "orange", "value": 50 },
          { "color": "red", "value": 75 }
        ]
      }
    }
  }
}
```

Bands across the full dial, one segment per step:

![Bands across the full dial](img/band-dial.png)

Turn the lower and middle range segments off to keep bands only where thresholds change:

![Threshold bands on the upper ranges only](img/band-upper.png)

`showThresholdStateOnValue` tints the value text with the active step color:

![Value takes the threshold color](img/band-on-value.png)

More steps give a finer band ring:

![Five-step fine bands](img/band-fine.png)

Bands read well on styled faces too; here on the VU dark dial:

![Bands on the VU dark face](img/band-vu-dark.png)

The repository also ships complete example dashboards under
[provisioning/dashboards](https://github.com/briangann/grafana-gauge-panel/tree/main/provisioning/dashboards/dashboards)
that run against the local development environment.
