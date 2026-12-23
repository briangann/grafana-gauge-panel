import React from 'react';

import { GrafanaTheme2, Threshold, getActiveThreshold, sortThresholds, ThresholdsConfig } from '@grafana/data';

import {
  CompassFinishId,
  CompassRoseId,
  ExpandedThresholdBand,
  FaceStyleId,
  GaugeOptions,
  Markers,
} from '../types';
import { drawBand, labelXCalc, labelYCalc, needleCalc } from './utils';

export const scaleLabelFontSize = (fontSize: number, radius: number, ticknessGaugeBasis: number) => {
  let scaledFontSize = fontSize * (radius / ticknessGaugeBasis);
  if (scaledFontSize < 4) {
    scaledFontSize = 0;
  }
  return scaledFontSize;
};

export const renderCircleGroup = (
  originX: number,
  originY: number,
  outerEdgeRadius: number,
  innerEdgeRadius: number,
  innerColor: string,
  outerEdgeColor: string,
  pivotColor: string,
  pivotRadius: number,
  showThresholdStateOnBackground: boolean,
  displayValue: number,
  thresholds: ThresholdsConfig | undefined,
  theme: GrafanaTheme2
) => {
  let gaugeFaceColor = innerColor;
  if (showThresholdStateOnBackground) {
    if (displayValue !== null && thresholds) {
      const aThreshold = getActiveThreshold(displayValue, thresholds.steps);
      gaugeFaceColor = aThreshold.color;
    }
  }
  return (
    <g id="circles">
      <circle
        cx={originX}
        cy={originY}
        r={outerEdgeRadius}
        fill={theme.visualization.getColorByName(outerEdgeColor)}
        stroke="none"
      ></circle>
      <circle
        cx={originX}
        cy={originY}
        r={innerEdgeRadius}
        fill={theme.visualization.getColorByName(gaugeFaceColor)}
        stroke="none"
      ></circle>
      <circle
        cx={originX}
        cy={originY}
        r={pivotRadius}
        fill={theme.visualization.getColorByName(pivotColor)}
        stroke="none"
      ></circle>
    </g>
  );
};

export const renderNeedle = (
  needleId: string,
  zeroNeedleAngle: number,
  originX: number,
  originY: number,
  needlePathStart: number,
  needlePathLength: number,
  markerEndShape: string,
  markerStartShape: string,
  markerEndEnabled: boolean,
  markerStartEnabled: boolean,
  needleColor: string,
  needleWidth: number,
  theme: GrafanaTheme2,
  initialTransform?: string
) => {
  const pathNeedle = needleCalc(zeroNeedleAngle, originX, originY, needlePathStart, needlePathLength);
  const endShape = Markers.find((e) => e.name === markerEndShape) || Markers[0];
  const startShape = Markers.find((e) => e.name === markerStartShape) || Markers[1];
  return (
    <g id="needle">
      {pathNeedle.length > 0 && (
        <>
          <path
            id={needleId}
            d={pathNeedle}
            transform={initialTransform}
            markerEnd={markerEndEnabled ? 'url(#marker_' + endShape.name + ')' : undefined}
            markerStart={markerStartEnabled ? 'url(#marker_' + startShape.name + ')' : undefined}
            markerHeight={6}
            markerWidth={6}
            strokeLinecap="round"
            stroke={theme.visualization.getColorByName(needleColor)}
            strokeWidth={needleWidth + 'px'}
          />
        </>
      )}
    </g>
  );
};

export const NEEDLE_CAP_METALS: Record<FaceStyleId, [string, string, string]> = {
  none: ['#f2f2f2', '#b8b8b8', '#6e6e6e'],
  depth: ['#f2f2f2', '#b8b8b8', '#6e6e6e'],
  vintage: ['#f4d99a', '#c9a25e', '#7a5c2e'],
  chrome: ['#f2f2f2', '#b8b8b8', '#6e6e6e'],
  vu: ['#f4d99a', '#c9a25e', '#7a5c2e'],
  'vu-dark': ['#f4d99a', '#c9a25e', '#7a5c2e'],
};

export const renderNeedleIndustrial = (
  needleId: string,
  faceStyle: FaceStyleId,
  zeroNeedleAngle: number,
  originX: number,
  originY: number,
  radius: number,
  pointerLen: number,
  needleColor: string,
  needleWidth: number,
  initialTransform?: string
): React.ReactElement => {
  const angleRad = ((zeroNeedleAngle + 90) * Math.PI) / 180;
  const ux = Math.cos(angleRad);
  const uy = Math.sin(angleRad);
  const vx = -uy;
  const vy = ux;
  const pt = (along: number, across: number): string =>
    `${(originX + ux * along + vx * across).toFixed(2)},${(originY + uy * along + vy * across).toFixed(2)}`;

  const samples = 14;
  const wb = Math.max(needleWidth * 0.8, 2);
  const wt = 1.1;
  const tailLen = radius * 0.4;
  const pts: string[] = [];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    pts.push(pt(pointerLen * t, wb + (wt - wb) * t));
  }
  pts.push(pt(pointerLen + 1.5, wt));
  for (let i = samples; i >= 0; i--) {
    const t = i / samples;
    pts.push(pt(pointerLen * t, -(wb + (wt - wb) * t)));
  }

  const wm = radius * 0.065;
  const base = wb * 0.85;
  const wAt = (t: number): number => {
    if (t <= 0.75) {
      return base + (wm - base) * Math.sin((Math.PI / 2) * (t / 0.75));
    }
    return wm - wm * 0.35 * ((t - 0.75) / 0.25);
  };
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    pts.push(pt(-tailLen * t, wAt(t)));
  }
  pts.push(pt(-tailLen - 1.5, 0.8));
  for (let i = samples; i >= 0; i--) {
    const t = i / samples;
    pts.push(pt(-tailLen * t, -wAt(t)));
  }

  const [capLight, capMid, capDark] = NEEDLE_CAP_METALS[faceStyle] ?? NEEDLE_CAP_METALS.none;
  const capR = radius * 0.05;
  return (
    <g id="needleIndustrial">
      <path
        id={needleId}
        d={`M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`}
        transform={initialTransform}
        fill={needleColor}
        stroke="none"
      />
      <defs>
        <radialGradient id={`${needleId}-cap`} cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor={capLight} />
          <stop offset="55%" stopColor={capMid} />
          <stop offset="100%" stopColor={capDark} />
        </radialGradient>
      </defs>
      <circle cx={originX} cy={originY} r={capR} fill={`url(#${needleId}-cap)`} stroke="none" />
      <circle cx={originX} cy={originY} r={capR * 0.3} fill="#242424" stroke="none" />
    </g>
  );
};

export const renderNeedleCompass = (
  needleId: string,
  faceStyle: FaceStyleId,
  zeroNeedleAngle: number,
  originX: number,
  originY: number,
  radius: number,
  needleColor: string,
  southColor: string,
  needleWidth: number,
  initialTransform?: string
): React.ReactElement => {
  const angleRad = ((zeroNeedleAngle + 90) * Math.PI) / 180;
  const ux = Math.cos(angleRad);
  const uy = Math.sin(angleRad);
  const vx = -uy;
  const vy = ux;
  const pt = (along: number, across: number): string =>
    `${(originX + ux * along + vx * across).toFixed(2)},${(originY + uy * along + vy * across).toFixed(2)}`;

  const northLen = radius * 0.66;
  const southLen = radius * 0.55;
  const kite = (len: number, sign: number): string => {
    const wb = Math.max(len * 0.11, needleWidth * 0.8);
    const w0 = wb * 0.55;
    return (
      `M ${pt(0, -w0)} L ${pt(sign * len * 0.35, -wb)} L ${pt(sign * len, 0)} ` +
      `L ${pt(sign * len * 0.35, wb)} L ${pt(0, w0)} Z`
    );
  };

  const [capLight, capMid, capDark] = NEEDLE_CAP_METALS[faceStyle] ?? NEEDLE_CAP_METALS.none;
  const domeR = radius * 0.045;
  return (
    <g id="needleCompass">
      <g id={needleId} transform={initialTransform}>
        <path d={kite(northLen, 1)} fill={needleColor} stroke="none" />
        <path d={kite(southLen, -1)} fill={southColor} stroke="none" />
      </g>
      <defs>
        <radialGradient id={`${needleId}-dome`} cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor={capLight} />
          <stop offset="55%" stopColor={capMid} />
          <stop offset="100%" stopColor={capDark} />
        </radialGradient>
      </defs>
      <circle cx={originX} cy={originY} r={domeR} fill={`url(#${needleId}-dome)`} stroke="none" />
    </g>
  );
};

const ROSE_LETTERS: Record<string, Array<[string, number]>> = {
  cardinal: [
    ['N', 0],
    ['E', 90],
    ['S', 180],
    ['W', 270],
  ],
  intercardinal: [
    ['N', 0],
    ['NE', 45],
    ['E', 90],
    ['SE', 135],
    ['S', 180],
    ['SW', 225],
    ['W', 270],
    ['NW', 315],
  ],
};

export const renderCompassRose = (
  originX: number,
  originY: number,
  radius: number,
  starColor: string,
  letterColor: string,
  variant: CompassRoseId,
  finish: CompassFinishId
): React.ReactElement => {
  const outer = radius * 0.4;
  const inner = outer * 0.2;
  const diagonal = outer * 0.55;
  const ptAt = (deg: number, r: number): string => {
    const bearing = (deg * Math.PI) / 180;
    return `${(originX + r * Math.sin(bearing)).toFixed(2)},${(originY - r * Math.cos(bearing)).toFixed(2)}`;
  };
  const pts: string[] = [];
  for (let k = 0; k < 8; k++) {
    const rOut = k % 2 === 0 ? outer : diagonal;
    pts.push(ptAt(k * 45, rOut));
    pts.push(ptAt(k * 45 + 22.5, inner));
  }
  const letterRing = radius * 0.55;
  const letters = ROSE_LETTERS[variant] ?? [];
  const letterSize = radius * 0.065;
  const interSize = radius * 0.05;
  const starBody =
    finish === 'twotone' ? (
      <g>
        {Array.from({ length: 8 }, (_, k) => (
          <g key={k}>
            <path
              d={`M ${originX},${originY} L ${ptAt(k * 45, k % 2 === 0 ? outer : diagonal)} L ${ptAt(
                k * 45 - 22.5,
                inner
              )} Z`}
              fill={starColor}
            />
            <path
              d={`M ${originX},${originY} L ${ptAt(k * 45, k % 2 === 0 ? outer : diagonal)} L ${ptAt(
                k * 45 + 22.5,
                inner
              )} Z`}
              fill={starColor}
              fillOpacity={0.45}
            />
          </g>
        ))}
      </g>
    ) : (
      <path d={`M ${pts[0]} L ${pts.slice(1).join(' L ')} Z`} fill={starColor} />
    );
  return (
    <g id="compassRose">
      {starBody}
      {letters.map(([text, deg]) => {
        const bearing = (deg * Math.PI) / 180;
        const size = text.length === 1 ? letterSize : interSize;
        return (
          <text
            key={text}
            x={originX + letterRing * Math.sin(bearing)}
            y={originY - letterRing * Math.cos(bearing)}
            fill={letterColor}
            fontSize={size}
            fontWeight={600}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {text}
          </text>
        );
      })}
    </g>
  );
};
export const renderTicks = (
  tickPathsMaj: string[],
  tickPathsMin: string[],
  tickWidthMajorCalc: number,
  tickWidthMinorCalc: number,
  tickMajorColor: string,
  tickMinorColor: string,
  theme: GrafanaTheme2
) => {
  return (
    <g id="ticks">
      <g id="minorTickMarks">
        {tickPathsMin.length > 0 &&
          tickPathsMin.map((d: string, index: number) => (
            <path
              key={`tick-minor-${index}`}
              d={d}
              stroke={theme.visualization.getColorByName(tickMinorColor)}
              strokeWidth={tickWidthMinorCalc + 'px'}
            />
          ))}
      </g>
      <g id="majorTickMarks">
        {tickPathsMaj.length > 0 &&
          tickPathsMaj.map((d: string, index: number) => (
            <path
              key={`tick-major-${index}`}
              d={d}
              stroke={theme.visualization.getColorByName(tickMajorColor)}
              strokeWidth={tickWidthMajorCalc + 'px'}
            />
          ))}
      </g>
    </g>
  );
};

export interface TickLabel {
  text: string;
  unitLine?: string;
}

export const renderMajorTickLabels = (
  tickAnglesMaj: number[],
  formattedLabels: TickLabel[] | null,
  plainLabels: string[],
  tickLabelFontSize: number,
  gaugeRadius: number,
  ticknessGaugeBasis: number,
  tickLabelColor: string,
  tickFont: string,
  labelStart: number,
  originX: number,
  originY: number,
  theme: GrafanaTheme2
) => {
  let maxLabelLength = 0;
  const labels: TickLabel[] = formattedLabels ?? plainLabels.map((text) => ({ text }));
  for (const item of labels) {
    if (item.text.length > maxLabelLength) {
      maxLabelLength = item.text.length;
    }
  }
  const tmpTickLabelFontSize = scaleLabelFontSize(tickLabelFontSize, gaugeRadius, ticknessGaugeBasis);
  const fillColor = theme.visualization.getColorByName(tickLabelColor) || '#000000';
  return (
    <g id="majorTickLabels">
      {tickAnglesMaj.length > 0 &&
        tickAnglesMaj.map((item: number, index: number) => {
          const label = labels[index];
          const xPos = labelXCalc(item, maxLabelLength, label.text, tmpTickLabelFontSize, labelStart, originX) || 0;
          return (
            <text
              key={`mtl_${index}`}
              x={xPos}
              y={labelYCalc(item, tmpTickLabelFontSize, labelStart, originY) || 0}
              fontSize={tmpTickLabelFontSize || 12}
              textAnchor="middle"
              fill={fillColor}
              fontWeight={'bold'}
              fontFamily={tickFont || 'Inter'}
            >
              {label.text}
              {label.unitLine && (
                <tspan
                  x={xPos}
                  dy={tmpTickLabelFontSize * 0.9}
                  fontSize={tmpTickLabelFontSize * 0.7}
                  fontWeight={'normal'}
                >
                  {label.unitLine}
                </tspan>
              )}
            </text>
          );
        })}
    </g>
  );
};

export const renderTitleLabel = (
  showTitle: boolean,
  displayTitle: string,
  titleFont: string,
  titleFontSize: number,
  titleLabelY: number,
  labelStart: number,
  originX: number,
  titleColor: string,
  theme: GrafanaTheme2
) => {
  if (!showTitle || displayTitle.length === 0) {
    return false;
  }
  return (
    <g id="titleLabels">
      <text
        x={labelXCalc(0, 0, displayTitle, titleFontSize, labelStart, originX)}
        y={titleLabelY}
        fontSize={titleFontSize}
        textAnchor="middle"
        fill={theme.visualization.getColorByName(titleColor)}
        fontWeight={'bold'}
        fontFamily={titleFont}
      >
        {displayTitle}
      </text>
    </g>
  );
};

export const renderValueLabel = (
  displayFormatted: string,
  valueFont: string,
  valueFontSize: number,
  valueLabelY: number,
  labelStart: number,
  originX: number,
  valueColor: string,
  theme: GrafanaTheme2
) => {
  return (
    <g id="valueLabels">
      <text
        x={labelXCalc(0, 0, displayFormatted, valueFontSize, labelStart, originX)}
        y={valueLabelY}
        fontSize={valueFontSize}
        textAnchor="middle"
        fill={theme.visualization.getColorByName(valueColor)}
        fontWeight={'bold'}
        fontFamily={valueFont}
      >
        {displayFormatted}
      </text>
    </g>
  );
};

export const renderThresholdBands = (
  showThresholdBandOnGauge: boolean,
  showThresholdBandLowerRange: boolean,
  showThresholdBandMiddleRange: boolean,
  showThresholdBandUpperRange: boolean,
  thresholds: ThresholdsConfig | undefined,
  minValue: number,
  maxValue: number,
  zeroTickAngle: number,
  maxTickAngle: number,
  gaugeRadius: number,
  originX: number,
  originY: number,
  theme: GrafanaTheme2
) => {
  if (!showThresholdBandOnGauge) {
    return;
  }
  if (!thresholds || thresholds.steps.length === 0) {
    return;
  }
  const sorted = sortThresholds(thresholds.steps);

  let lowerBand: ExpandedThresholdBand | undefined;
  if (sorted.length > 0) {
    let nextThresholdValue = maxValue;
    if (sorted.length > 1) {
      nextThresholdValue = sorted[1].value;
    }
    if (nextThresholdValue === Infinity) {
      nextThresholdValue = maxValue;
    }
    let min = sorted[0].value;
    if (min === -Infinity) {
      min = minValue;
    }
    lowerBand = { index: 0, min, max: nextThresholdValue, color: sorted[0].color };
  }

  let upperBand: ExpandedThresholdBand | undefined;
  const upperIndex = sorted.length - 1;
  if (upperIndex > 0) {
    upperBand = { index: upperIndex, min: sorted[upperIndex].value, max: maxValue, color: sorted[upperIndex].color };
  }

  let innerBands: ExpandedThresholdBand[] | undefined;
  if (lowerBand && upperBand) {
    innerBands = [];
    for (let i = lowerBand.index + 1; i < upperBand.index; i++) {
      innerBands.push({ index: i, min: sorted[i].value, max: sorted[i + 1].value, color: sorted[i].color });
    }
  }

  const bandOptions = {
    minValue,
    maxValue,
    zeroTickAngle,
    maxTickAngle,
    gaugeRadius,
  } as GaugeOptions;

  return (
    <>
      {showThresholdBandLowerRange &&
        lowerBand &&
        drawBand(lowerBand.min, lowerBand.max, lowerBand.color, originX, originY, bandOptions, theme, 'band-lower')}
      {showThresholdBandMiddleRange &&
        innerBands &&
        innerBands.map((aBand: ExpandedThresholdBand) => {
          return drawBand(
            aBand.min,
            aBand.max,
            aBand.color,
            originX,
            originY,
            bandOptions,
            theme,
            `band-middle-${aBand.index}`
          );
        })}
      {showThresholdBandUpperRange &&
        upperBand &&
        drawBand(upperBand.min, upperBand.max, upperBand.color, originX, originY, bandOptions, theme, 'band-upper')}
    </>
  );
};
