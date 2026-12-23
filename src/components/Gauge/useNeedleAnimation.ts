import { useEffect, useRef } from 'react';

import { interpolateString, select, type ScaleLinear } from 'd3';
import { easeQuadIn } from 'd3-ease';

import { clampNeedleAngle, computeNeedleAngle, type NeedleAngleBounds } from './needle_utils';

interface NeedleAnimationOptions {
  displayValue: number;
  minValue: number;
  maxValue: number;
  zeroTickAngle: number;
  maxTickAngle: number;
  zeroNeedleAngle: number;
  maxNeedleAngle: number;
  allowNeedleCrossLimits: boolean;
  needleCrossLimitDegrees: number;
  animateNeedleValueTransition: boolean;
  animateNeedleValueTransitionSpeed: number;
  originX: number;
  originY: number;
  valueScale: ScaleLinear<number, number>;
}

export const useNeedleAnimation = (needleId: string, opts: NeedleAnimationOptions) => {
  const lastNeedleAngleRef = useRef<number | null>(null);

  // Animate the needle to the current displayValue
  useEffect(() => {
    if (opts.displayValue === null || isNaN(opts.displayValue)) {
      return;
    }
    const needleEl = document.getElementById(needleId);
    if (!needleEl) {
      return;
    }

    const bounds: NeedleAngleBounds = {
      minValue: opts.minValue,
      maxValue: opts.maxValue,
      zeroTickAngle: opts.zeroTickAngle,
      maxTickAngle: opts.maxTickAngle,
      zeroNeedleAngle: opts.zeroNeedleAngle,
      maxNeedleAngle: opts.maxNeedleAngle,
      allowNeedleCrossLimits: opts.allowNeedleCrossLimits,
      needleCrossLimitDegrees: opts.needleCrossLimitDegrees,
    };

    const { angle: needleAngleNew, clampedAt: newClampedAt } = computeNeedleAngle(
      opts.displayValue,
      bounds,
      opts.valueScale
    );

    // On first render (ref is null), snap immediately with no animation
    const isFirstRender = lastNeedleAngleRef.current === null;

    // Clamp the old angle using the same cross-limit logic as the new angle
    const oldClamped = clampNeedleAngle(lastNeedleAngleRef.current ?? needleAngleNew, bounds);
    const needleAngleOld = oldClamped.angle;
    const oldClampedAt = oldClamped.clampedAt;

    // Skip animation if both old and new angles are clamped to the same limit
    if (!isFirstRender && newClampedAt !== null && newClampedAt === oldClampedAt) {
      lastNeedleAngleRef.current = needleAngleNew;
      return;
    }

    let transitionSpeed = 0;
    if (!isFirstRender && opts.animateNeedleValueTransition) {
      transitionSpeed = opts.animateNeedleValueTransitionSpeed;
    }

    // Update the ref before starting the transition so mid-transition
    // interruptions use the correct target angle
    lastNeedleAngleRef.current = needleAngleNew;

    const needlePath = select(needleEl);
    const needleCentre = opts.originX + ',' + opts.originY;

    needlePath
      .transition()
      .duration(transitionSpeed)
      .ease(easeQuadIn)
      .attrTween('transform', () => {
        return interpolateString(
          'rotate(' + needleAngleOld + ',' + needleCentre + ')',
          'rotate(' + needleAngleNew + ',' + needleCentre + ')'
        );
      });
  }, [
    needleId,
    opts.displayValue,
    opts.originX,
    opts.originY,
    opts.minValue,
    opts.maxValue,
    opts.valueScale,
    opts.zeroTickAngle,
    opts.maxTickAngle,
    opts.zeroNeedleAngle,
    opts.maxNeedleAngle,
    opts.animateNeedleValueTransition,
    opts.animateNeedleValueTransitionSpeed,
    opts.allowNeedleCrossLimits,
    opts.needleCrossLimitDegrees,
  ]);
};
