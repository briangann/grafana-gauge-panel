/**
 * getNeedleAngleMinimum
 *
 * Needle Angle passed in is relative to the "zeroNeedleAngle"
 *
 * To get the actual angle to be used this value is added to the zeroNeedleAngle
 *
 * If the value is "below" the zeroNeedleAngle, the returned value is just the zeroNeedleAngle
 * If "burying the needle" is allowed, then the angle returned will be the zeroNeedleAngle minus 5 degrees.\
 *  - if the value is less than zero, just the zeroNeedleAngle is returned
 *
 * @param allowNeedleCrossLimits boolean
 * @param needleAngle angle to test
 * @param zeroTickAngle angle where the tick label starts
 * @param zeroNeedleAngle angle where the needle starts
 * @param crossLimitDegree how far to cross limits
 * @returns angle to be used (absolute angle, no longer relative)
 */
export const getNeedleAngleMinimum = (
  allowNeedleCrossLimits: boolean,
  needleAngle: number,
  zeroTickAngle: number,
  zeroNeedleAngle: number,
  crossLimitDegree: number
) => {
  // check if the needleAngle is below the zeroTickAngle
  if (needleAngle + zeroNeedleAngle < zeroTickAngle) {
    // check if burying the needle is enabled
    if (allowNeedleCrossLimits) {
      if (needleAngle < zeroTickAngle) {
        return -crossLimitDegree;
      } else {
        return zeroNeedleAngle;
      }
    } else {
      return zeroNeedleAngle;
    }
  }
  return needleAngle;
};

export const getNeedleAngleMaximum = (
  allowNeedleCrossLimits: boolean,
  needleAngle: number,
  zeroTickAngle: number,
  zeroNeedleAngle: number,
  maxTickAngle: number,
  maxNeedleAngle: number,
  crossLimitDegree: number
) => {
  // angle passed in is relative to zeroTickAngle
  if (needleAngle + zeroTickAngle > maxTickAngle) {
    if (allowNeedleCrossLimits) {
      // check if the needle can be extended beyond max (it is less than 360)
      const testMaxAngle = needleAngle + zeroTickAngle;
      if (testMaxAngle > maxTickAngle) {
        // make sure it is not above 360 minus cross limit
        if (maxTickAngle < 360 - crossLimitDegree) {
          // allow it to be set to maxTickAngle plus crossLimitDegree, without going below zero
          return maxTickAngle + crossLimitDegree - zeroNeedleAngle;
        } else {
          return maxNeedleAngle - zeroNeedleAngle;
        }
      }
    } else {
      return maxNeedleAngle - zeroNeedleAngle;
    }
  }
  return needleAngle - zeroNeedleAngle;
};

export interface NeedleAngleBounds {
  minValue: number;
  maxValue: number;
  zeroTickAngle: number;
  maxTickAngle: number;
  zeroNeedleAngle: number;
  maxNeedleAngle: number;
  allowNeedleCrossLimits: boolean;
  needleCrossLimitDegrees: number;
}

export interface NeedleAngleResult {
  angle: number;
  clampedAt: 'max' | 'min' | null;
}

// Cross-limit clamp a needle angle (relative to zeroNeedleAngle) to the tick
// bounds. Shared by the animation hook and the initial-paint transform bake so
// both use the exact same math.
export const clampNeedleAngle = (angle: number, bounds: NeedleAngleBounds): NeedleAngleResult => {
  let clampedAt: 'max' | 'min' | null = null;
  let clamped = angle;
  if (clamped + bounds.zeroNeedleAngle > bounds.maxTickAngle) {
    clamped = getNeedleAngleMaximum(
      bounds.allowNeedleCrossLimits,
      clamped,
      bounds.zeroTickAngle,
      bounds.zeroNeedleAngle,
      bounds.maxTickAngle,
      bounds.maxNeedleAngle,
      bounds.needleCrossLimitDegrees
    );
    clampedAt = 'max';
  }
  if (clamped + bounds.zeroNeedleAngle < bounds.zeroTickAngle) {
    clamped = getNeedleAngleMinimum(
      bounds.allowNeedleCrossLimits,
      clamped,
      bounds.zeroTickAngle,
      bounds.zeroNeedleAngle,
      bounds.needleCrossLimitDegrees
    );
    clampedAt = 'min';
  }
  return { angle: clamped, clampedAt };
};

// Map a display value to the needle's rotate() angle: clamp the value when
// cross-limits are disabled, scale to an angle, then cross-limit clamp.
export const computeNeedleAngle = (
  value: number,
  bounds: NeedleAngleBounds,
  valueScale: (value: number) => number
): NeedleAngleResult => {
  let v = value;
  if (!bounds.allowNeedleCrossLimits) {
    const lowerBound = Math.min(bounds.minValue, bounds.maxValue);
    const upperBound = Math.max(bounds.minValue, bounds.maxValue);
    v = Math.max(lowerBound, Math.min(upperBound, v));
  }
  const scaled = valueScale(v);
  const angle = scaled !== undefined ? scaled - bounds.zeroNeedleAngle : 0;
  return clampNeedleAngle(angle, bounds);
};
