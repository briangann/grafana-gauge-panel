import React, { useEffect, useId, useMemo, useState } from 'react';

import { scaleLinear } from 'd3';

import { useStyles2, useTheme2 } from '@grafana/ui';
import { getActiveThreshold, GrafanaTheme2 } from '@grafana/data';

import { COMPASS_SOUTH_COLOR_DEFAULT, FACE_STYLE_IDS, FaceStyleId, GaugeOptions, NEEDLE_STYLE_DEFAULT } from '../types';
import { createNeedleMarkers, labelYCalc } from './utils';
import { computeNeedleAngle } from './needle_utils';
import {
  renderCircleGroup,
  renderMajorTickLabels,
  renderCompassRose,
  renderNeedle,
  renderNeedleCompass,
  renderNeedleIndustrial,
  renderThresholdBands,
  renderTicks,
  renderTitleLabel,
  renderValueLabel,
  scaleLabelFontSize,
} from './gauge_render';
import { getWrapperStyles, getSVGStyles } from './gauge_styles';
import {
  facePaletteFor,
  faceTickWidthMinor,
  makeFaceStyleIds,
  renderFaceStyleDefs,
  renderGlassOverlay,
  renderGlassVariant,
  renderStyledCircleGroup,
  resolveFaceColors,
} from './face_styles';
import { useGaugeDimensions } from './useGaugeDimensions';
import { useTickComputations } from './useTickComputations';
import { useNeedleAnimation } from './useNeedleAnimation';

export const Gauge: React.FC<GaugeOptions> = (options) => {
  const { onTicksClamped } = options;
  const divStyles = useStyles2(getWrapperStyles);
  const svgStyles = useStyles2(getSVGStyles);
  const needleId = useId();
  const theme2 = useTheme2();
  const faceStyle: FaceStyleId =
    options.faceStyle && FACE_STYLE_IDS.includes(options.faceStyle) ? options.faceStyle : 'none';
  const glassVariant = options.glassVariant ?? 'off';
  const rawStyleId = useId();
  const styleIds = useMemo(() => makeFaceStyleIds(rawStyleId.replace(/:/g, '')), [rawStyleId]);

  const facePalette = useMemo(
    () =>
      facePaletteFor(faceStyle, theme2.isLight, {
        outerEdgeColor: options.outerEdgeColor,
        innerColor: options.innerColor,
      }),
    [faceStyle, theme2, options.outerEdgeColor, options.innerColor]
  );

  const faceColors = useMemo(() => resolveFaceColors(faceStyle, options), [faceStyle, options]);

  const {
    SVGSize,
    needleWidth,
    tickWidthMajorCalc,
    tickWidthMinorCalc,
    outerEdgeRadius,
    innerEdgeRadius,
    originX,
    originY,
    needlePathLength,
    needlePathStart,
    tickStartMaj,
    tickStartMin,
    labelStart,
  } = useGaugeDimensions({
    gaugeRadius: options.gaugeRadius,
    needleWidth: options.needleWidth,
    ticknessGaugeBasis: options.ticknessGaugeBasis,
    needleLengthNeg: options.needleLengthNeg,
    tickWidthMajor: options.tickWidthMajor,
    tickWidthMinor: faceTickWidthMinor(faceStyle, options.tickWidthMinor),
    padding: options.padding,
    edgeWidth: options.edgeWidth,
    tickEdgeGap: options.tickEdgeGap,
    tickLengthMaj: options.tickLengthMaj,
    tickLengthMin: options.tickLengthMin,
    needleTickGap: options.needleTickGap,
    tickLabelFontSize: options.tickLabelFontSize,
  });

  const valueScale = useMemo(() => {
    return scaleLinear()
      .domain([options.minValue, options.maxValue])
      .range([options.zeroTickAngle, options.maxTickAngle]);
  }, [options.minValue, options.maxValue, options.zeroTickAngle, options.maxTickAngle]);

  // Bake the needle angle into the first paint. Previously the transform was
  // applied only after paint by the animation hook (effect → d3 timer), which
  // on slow hardware left the needle visibly stuck at the zero angle while the
  // rest of the gauge was already rendered at the correct value.
  //
  // useState (not useMemo): the attribute must be written exactly once, at
  // mount. If React re-rendered it on every displayValue change, it would
  // rewrite the transform to the final angle and the d3 transition would then
  // rewind it to the old angle on its first tween tick. That would be a visible flash on
  // every animated update. With mount-once state, React never rewrites the
  // attribute after mount, so d3 owns it outright.
  const [initialNeedleTransform] = useState(() => {
    const value = options.displayValue;
    if (value === null || value === undefined || isNaN(value)) {
      return undefined;
    }
    const { angle } = computeNeedleAngle(
      value,
      {
        minValue: options.minValue,
        maxValue: options.maxValue,
        zeroTickAngle: options.zeroTickAngle,
        maxTickAngle: options.maxTickAngle,
        zeroNeedleAngle: options.zeroNeedleAngle,
        maxNeedleAngle: options.maxNeedleAngle,
        allowNeedleCrossLimits: options.allowNeedleCrossLimits,
        needleCrossLimitDegrees: options.needleCrossLimitDegrees,
      },
      valueScale
    );
    return `rotate(${angle},${originX},${originY})`;
  });

  const { tickAnglesMaj, tickAnglesMin, tickMajorLabels, tickPathsMaj, tickPathsMin, ticksClamped } =
    useTickComputations({
      minValue: options.minValue,
      maxValue: options.maxValue,
      zeroTickAngle: options.zeroTickAngle,
      maxTickAngle: options.maxTickAngle,
      tickSpacingMajor: options.tickSpacingMajor,
      tickSpacingMinor: options.tickSpacingMinor,
      tickMaps: options.tickMapConfig.tickMaps,
      valueScale,
      originX,
      originY,
      tickStartMaj,
      tickStartMin,
      tickLengthMaj: options.tickLengthMaj,
      tickLengthMin: options.tickLengthMin,
    });

  useEffect(() => {
    onTicksClamped?.(ticksClamped);
  }, [ticksClamped, onTicksClamped]);

  useNeedleAnimation(needleId, {
    displayValue: options.displayValue ?? NaN,
    minValue: options.minValue,
    maxValue: options.maxValue,
    zeroTickAngle: options.zeroTickAngle,
    maxTickAngle: options.maxTickAngle,
    zeroNeedleAngle: options.zeroNeedleAngle,
    maxNeedleAngle: options.maxNeedleAngle,
    allowNeedleCrossLimits: options.allowNeedleCrossLimits,
    needleCrossLimitDegrees: options.needleCrossLimitDegrees,
    animateNeedleValueTransition: options.animateNeedleValueTransition,
    animateNeedleValueTransitionSpeed: options.animateNeedleValueTransitionSpeed,
    originX,
    originY,
    valueScale,
  });

  const needleStyle = options.needleStyle ?? NEEDLE_STYLE_DEFAULT;
  const compassRose = options.compassRose ?? 'off';
  const roseElement = useMemo(
    () =>
      compassRose === 'off'
        ? null
        : renderCompassRose(
            originX,
            originY,
            innerEdgeRadius,
            faceColors.tickMajorColor,
            faceColors.tickLabelColor,
            compassRose,
            options.compassStarFinish ?? 'solid'
          ),
    [
      compassRose,
      options.compassStarFinish,
      originX,
      originY,
      innerEdgeRadius,
      faceColors.tickMajorColor,
      faceColors.tickLabelColor,
    ]
  );
  const needleElement = useMemo(() => {
    if (needleStyle === 'compass') {
      return renderNeedleCompass(
        needleId,
        faceStyle,
        options.zeroNeedleAngle,
        originX,
        originY,
        innerEdgeRadius,
        faceColors.needleColor,
        options.compassSouthColor ?? COMPASS_SOUTH_COLOR_DEFAULT,
        needleWidth,
        initialNeedleTransform
      );
    }
    if (needleStyle === 'industrial') {
      return renderNeedleIndustrial(
        needleId,
        faceStyle,
        options.zeroNeedleAngle,
        originX,
        originY,
        innerEdgeRadius,
        needlePathStart + needlePathLength,
        faceColors.needleColor,
        needleWidth,
        initialNeedleTransform
      );
    }
    return renderNeedle(
      needleId,
      options.zeroNeedleAngle,
      originX,
      originY,
      needlePathStart,
      needlePathLength,
      options.markerEndShape,
      options.markerStartShape,
      options.markerEndEnabled,
      options.markerStartEnabled,
      faceColors.needleColor,
      needleWidth,
      theme2,
      initialNeedleTransform
    );
  }, [
    needleStyle,
    faceStyle,
    innerEdgeRadius,
    needleId,
    options.zeroNeedleAngle,
    options.compassSouthColor,
    originX,
    originY,
    needlePathStart,
    needlePathLength,
    options.markerEndShape,
    options.markerStartShape,
    options.markerEndEnabled,
    options.markerStartEnabled,
    faceColors.needleColor,
    needleWidth,
    theme2,
    initialNeedleTransform,
  ]);

  const { valueFontSize, titleFontSize, valueLabelY, titleLabelY } = useMemo(() => {
    const scaledValueFontSize = scaleLabelFontSize(
      options.valueFontSize,
      options.gaugeRadius,
      options.ticknessGaugeBasis
    );
    const scaledTitleFontSize = scaleLabelFontSize(
      options.titleFontSize,
      options.gaugeRadius,
      options.ticknessGaugeBasis
    );
    const valueLabelYPos = labelYCalc(0, scaledValueFontSize, labelStart, originY) + options.valueYOffset;
    const titleLabelYPos =
      labelYCalc(0, scaledTitleFontSize, labelStart, originY) +
      options.titleYOffset -
      scaledValueFontSize / 2 -
      scaledTitleFontSize / 2 -
      scaledTitleFontSize * 0.3;
    return {
      valueFontSize: scaledValueFontSize,
      titleFontSize: scaledTitleFontSize,
      valueLabelY: valueLabelYPos,
      titleLabelY: titleLabelYPos,
    };
  }, [
    options.valueFontSize,
    options.titleFontSize,
    options.gaugeRadius,
    options.ticknessGaugeBasis,
    options.valueYOffset,
    options.titleYOffset,
    labelStart,
    originY,
  ]);

  const valueColor = useMemo(() => {
    if (options.showThresholdStateOnValue && options.displayValue !== null && options.thresholds) {
      return getActiveThreshold(options.displayValue, options.thresholds.steps).color;
    }
    return faceColors.unitsLabelColor;
  }, [options.showThresholdStateOnValue, options.displayValue, options.thresholds, faceColors.unitsLabelColor]);

  const titleColor = useMemo(() => {
    if (options.showThresholdStateOnTitle && options.displayValue !== null && options.thresholds) {
      return getActiveThreshold(options.displayValue, options.thresholds.steps).color;
    }
    return faceColors.unitsLabelColor;
  }, [options.showThresholdStateOnTitle, options.displayValue, options.thresholds, faceColors.unitsLabelColor]);

  const faceStyleDefs = useMemo(
    () => (faceStyle === 'none' ? null : renderFaceStyleDefs(faceStyle, styleIds, facePalette)),
    [faceStyle, styleIds, facePalette]
  );

  const circleGroup = useMemo(() => {
    if (faceStyle !== 'none') {
      return renderStyledCircleGroup(
        styleIds,
        originX,
        originY,
        outerEdgeRadius,
        innerEdgeRadius,
        options.pivotRadius,
        facePalette,
        faceColors
      );
    }
    return renderCircleGroup(
      originX,
      originY,
      outerEdgeRadius,
      innerEdgeRadius,
      options.innerColor,
      options.outerEdgeColor,
      faceColors.pivotColor,
      options.pivotRadius,
      options.showThresholdStateOnBackground,
      options.displayValue ?? 0,
      options.thresholds,
      theme2
    );
  }, [
    options.innerColor,
    options.outerEdgeColor,
    options.pivotRadius,
    options.showThresholdStateOnBackground,
    options.displayValue,
    options.thresholds,
    originX,
    originY,
    outerEdgeRadius,
    innerEdgeRadius,
    theme2,
    faceStyle,
    styleIds,
    facePalette,
    faceColors,
  ]);

  const thresholdBands = useMemo(
    () =>
      renderThresholdBands(
        options.showThresholdBandOnGauge,
        options.showThresholdBandLowerRange,
        options.showThresholdBandMiddleRange,
        options.showThresholdBandUpperRange,
        options.thresholds,
        options.minValue,
        options.maxValue,
        options.zeroTickAngle,
        options.maxTickAngle,
        options.gaugeRadius,
        originX,
        originY,
        theme2
      ),
    [
      options.showThresholdBandOnGauge,
      options.showThresholdBandLowerRange,
      options.showThresholdBandMiddleRange,
      options.showThresholdBandUpperRange,
      options.thresholds,
      options.minValue,
      options.maxValue,
      options.zeroTickAngle,
      options.maxTickAngle,
      options.gaugeRadius,
      originX,
      originY,
      theme2,
    ]
  );

  const ticks = useMemo(
    () =>
      renderTicks(
        tickPathsMaj,
        tickPathsMin,
        tickWidthMajorCalc,
        tickWidthMinorCalc,
        faceColors.tickMajorColor,
        faceColors.tickMinorColor,
        theme2
      ),
    [
      tickPathsMaj,
      tickPathsMin,
      faceColors.tickMinorColor,
      faceColors.tickMajorColor,
      tickWidthMinorCalc,
      tickWidthMajorCalc,
      theme2,
    ]
  );

  const formattedTickLabels = useMemo(() => {
    if (!options.tickLabelFormatter) {
      return null;
    }
    const formatted = tickMajorLabels.map((label) => {
      const num = parseFloat(label);
      if (isNaN(num)) {
        return { text: label, suffix: '' };
      }
      const fv = options.tickLabelFormatter!(num);
      return { text: fv.text, suffix: ((fv.prefix ?? '') + (fv.suffix ?? '')).trim() };
    });
    const lastIndex = formatted.length - 1;
    return formatted.map((item, i) => {
      const showUnit =
        (i === 0 || i === lastIndex || (i > 0 && item.suffix !== formatted[i - 1].suffix)) && item.suffix !== '';
      return { text: item.text, unitLine: showUnit ? item.suffix : undefined };
    });
  }, [tickMajorLabels, options.tickLabelFormatter]);

  const majorTickLabelElements = useMemo(
    () =>
      renderMajorTickLabels(
        tickAnglesMaj,
        formattedTickLabels,
        tickMajorLabels,
        options.tickLabelFontSize,
        options.gaugeRadius,
        options.ticknessGaugeBasis,
        faceColors.tickLabelColor,
        options.tickFont,
        labelStart,
        originX,
        originY,
        theme2
      ),
    [
      tickAnglesMaj,
      formattedTickLabels,
      tickMajorLabels,
      faceColors.tickLabelColor,
      options.tickLabelFontSize,
      options.tickFont,
      options.gaugeRadius,
      options.ticknessGaugeBasis,
      labelStart,
      originX,
      originY,
      theme2,
    ]
  );

  const titleLabel = useMemo(
    () =>
      renderTitleLabel(
        options.showTitle,
        options.displayTitle,
        options.titleFont,
        titleFontSize,
        titleLabelY,
        labelStart,
        originX,
        titleColor,
        theme2
      ),
    [
      titleColor,
      options.showTitle,
      options.displayTitle,
      options.titleFont,
      titleFontSize,
      titleLabelY,
      labelStart,
      originX,
      theme2,
    ]
  );

  const valueLabel = useMemo(
    () =>
      renderValueLabel(
        options.displayFormatted,
        options.valueFont,
        valueFontSize,
        valueLabelY,
        labelStart,
        originX,
        valueColor,
        theme2
      ),
    [valueColor, options.displayFormatted, options.valueFont, valueFontSize, valueLabelY, labelStart, originX, theme2]
  );

  const needleMarkers = useMemo(
    () => createNeedleMarkers(faceColors.needleColor, theme2),
    [faceColors.needleColor, theme2]
  );

  return (
    <div className={divStyles}>
      <svg
        className={svgStyles}
        width={options.panelWidth}
        height={options.panelHeight}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox={`0,0,${SVGSize},${SVGSize}`}
      >
        {faceStyleDefs}
        <g>
          {circleGroup}
          {roseElement}
          {thresholdBands}
          {ticks}
          {options.showTickLabels !== false && majorTickLabelElements}
          {needleMarkers}
          {needleElement}
          {glassVariant === 'off' && renderGlassOverlay(faceStyle, styleIds, originX, originY, innerEdgeRadius)}
          {renderGlassVariant(glassVariant, styleIds, originX, originY, innerEdgeRadius)}
          {titleLabel}
          {options.showValue !== false && valueLabel}
        </g>
      </svg>
    </div>
  );
};
