---
title: Data formats
description: 'Learn what data formats the D3 Gauge panel accepts.'
sidebar_position: 2
---

This document explains the data the D3 Gauge panel needs from a query, so you can build a
matching query or check your test data.

## Supported data shape

The panel reduces every numeric field in the query result with the selected **Stat**
operator and displays the first field's result as the gauge value. The result can be a time
series or a table; the panel needs at least one numeric field to show a value.

### Example

| Time             | cpu_usage |
| ---------------- | --------- |
| 2026-12-26 09:00 | 41.2      |
| 2026-12-26 09:05 | 47.8      |
| 2026-12-26 09:10 | 39.6      |
| 2026-12-26 09:15 | 52.3      |

Fields configured with the `percent` or `percentunit` unit get their display range from the
field's Min and Max values (defaulting to 0-100 and 0-1) before the display processor runs.
The needle itself always follows the panel's Minimum Value and Maximum Value options.

## Field mapping

Mapping is mostly automatic: the first numeric field in the result becomes the gauge value,
and the **Stat** option (Mean, Sum, Last and the rest of the SingleStat reducers) decides
how multiple points in that field collapse into the displayed number. With **Show Display
Name on Gauge** enabled, the field or series name becomes the title above the value. Unit,
decimals and value mappings come from the field's standard options; thresholds are read per
field, falling back to the panel-level defaults.

## Check what your query returns

To see the data the panel receives, open the panel editor, click **Query inspector** and select the **Data**
tab. You can also turn on **Table view** at the top of the panel editor to see the data as a table.

## Reshape data that doesn't match

<!-- snippet:reshape-with-transformations -->

If a query returns data in a different shape, you can reshape it without changing the query. Select the **Transform data** tab in the panel editor and add a transformation. For more information, refer to [Transform data](https://grafana.com/docs/grafana/latest/panels-visualizations/query-transform-data/transform-data/).

<!-- /snippet:reshape-with-transformations -->