import {
  COMPASS_SOUTH_COLOR_DEFAULT,
  CompassFinishId,
  CompassRoseId,
  FACE_COLOR_DEFAULTS,
  FaceStyleId,
  FontFamilyOptions,
  FontSizes,
  GaugeOptions,
  GlassVariant,
  MarkerOptions,
  NEEDLE_STYLE_DEFAULT,
  NeedleStyleId,
  PresetId,
  TICK_WIDTH_MINOR_DEFAULT,
} from './types';

export interface PresetBundle {
  showTitle: boolean;
  showValue: boolean;
  showTickLabels: boolean;
  valueFont: string;
  valueFontSize: number;
  titleFont: string;
  titleFontSize: number;
  tickLabelFontSize: number;
  tickFont: string;
  animateNeedleValueTransition: boolean;
  animateNeedleValueTransitionSpeed: number;
  allowNeedleCrossLimits: boolean;
  needleCrossLimitDegrees: number;
  markerEndEnabled: boolean;
  markerEndShape: string;
  markerStartEnabled: boolean;
  markerStartShape: string;
  outerEdgeColor: string;
  innerColor: string;
  pivotColor: string;
  needleColor: string;
  unitsLabelColor: string;
  tickLabelColor: string;
  tickMajorColor: string;
  tickMinorColor: string;
  compassSouthColor: string;
  faceStyle: FaceStyleId;
  glassVariant: GlassVariant;
  needleStyle: NeedleStyleId;
  compassRose: CompassRoseId;
  compassStarFinish: CompassFinishId;
  gaugeRadius: number;
  pivotRadius: number;
  padding: number;
  edgeWidth: number;
  tickEdgeGap: number;
  tickLengthMaj: number;
  tickWidthMajor: number;
  tickLengthMin: number;
  ticknessGaugeBasis: number;
  tickWidthMinor: number;
  needleWidth: number;
  needleTickGap: number;
  needleLengthNeg: number;
  zeroTickAngle: number;
  maxTickAngle: number;
  zeroNeedleAngle: number;
  maxNeedleAngle: number;
  valueYOffset: number;
  titleYOffset: number;
  formatTickLabelsWithUnit: boolean;
}

// The static visualization vector every preset carries: the module default look.
// A panel that has never picked a preset (or predates presets) renders this vector,
// so flat classic must stay equal to it or the base chip stops being truthful.
export const BASE_BUNDLE: PresetBundle = {
  showTitle: false,
  showValue: true,
  showTickLabels: true,
  valueFont: FontFamilyOptions[3].value,
  valueFontSize: FontSizes[17].value,
  titleFont: FontFamilyOptions[3].value,
  titleFontSize: FontSizes[17].value,
  tickLabelFontSize: FontSizes[14].value,
  tickFont: FontFamilyOptions[3].value,
  animateNeedleValueTransition: true,
  animateNeedleValueTransitionSpeed: 100,
  allowNeedleCrossLimits: true,
  needleCrossLimitDegrees: 5,
  markerEndEnabled: false,
  markerEndShape: MarkerOptions[0].value,
  markerStartEnabled: false,
  markerStartShape: MarkerOptions[1].value,
  outerEdgeColor: '#0099cc',
  innerColor: '#ffffff',
  pivotColor: FACE_COLOR_DEFAULTS.pivotColor,
  needleColor: FACE_COLOR_DEFAULTS.needleColor,
  unitsLabelColor: FACE_COLOR_DEFAULTS.unitsLabelColor,
  tickLabelColor: FACE_COLOR_DEFAULTS.tickLabelColor,
  tickMajorColor: FACE_COLOR_DEFAULTS.tickMajorColor,
  tickMinorColor: FACE_COLOR_DEFAULTS.tickMinorColor,
  compassSouthColor: COMPASS_SOUTH_COLOR_DEFAULT,
  faceStyle: 'none',
  glassVariant: 'off',
  needleStyle: NEEDLE_STYLE_DEFAULT,
  compassRose: 'off',
  compassStarFinish: 'solid',
  gaugeRadius: 0,
  pivotRadius: 0.1,
  padding: 0.05,
  edgeWidth: 0.05,
  tickEdgeGap: 0.05,
  tickLengthMaj: 0.15,
  tickWidthMajor: 5,
  tickLengthMin: 0.05,
  ticknessGaugeBasis: 200,
  tickWidthMinor: TICK_WIDTH_MINOR_DEFAULT,
  needleWidth: 5,
  needleTickGap: 0.05,
  needleLengthNeg: 0,
  zeroTickAngle: 60,
  maxTickAngle: 300,
  zeroNeedleAngle: 40,
  maxNeedleAngle: 320,
  valueYOffset: 0,
  titleYOffset: 0,
  formatTickLabelsWithUnit: false,
};

export const DEFAULT_BASE: PresetId = 'flat';

export interface PresetDefinition {
  id: PresetId;
  label: string;
  bundle: PresetBundle;
}

export const PRESET_DEFINITIONS: PresetDefinition[] = [
  {
    id: 'flat',
    label: 'Flat classic',
    bundle: { ...BASE_BUNDLE },
  },
  {
    id: 'depth',
    label: 'Depth polished',
    bundle: { ...BASE_BUNDLE, faceStyle: 'depth' },
  },
  {
    id: 'chrome',
    label: 'Chrome automotive',
    bundle: { ...BASE_BUNDLE, faceStyle: 'chrome' },
  },
  {
    id: 'vu-dark',
    label: 'VU dark dial',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu-dark' },
  },
  {
    id: 'vu-dark-rim',
    label: 'VU dark + rim',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu-dark', glassVariant: 'rim' },
  },
  {
    id: 'vu-dark-smoked',
    label: 'VU dark + smoked',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu-dark', glassVariant: 'smoked' },
  },
  {
    id: 'industrial',
    label: 'Industrial',
    bundle: { ...BASE_BUNDLE, needleStyle: 'industrial' },
  },
  {
    id: 'compass',
    label: 'Compass',
    bundle: { ...BASE_BUNDLE, needleStyle: 'compass', compassRose: 'cardinal' },
  },
  {
    id: 'vintage',
    label: 'Vintage panel',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vintage' },
  },
  {
    id: 'vintage-smoked',
    label: 'Vintage smoked',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vintage', glassVariant: 'smoked' },
  },
  {
    id: 'vu',
    label: 'VU backlit',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu' },
  },
  {
    id: 'vu-compass',
    label: 'VU compass',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu', needleStyle: 'compass', compassRose: 'cardinal' },
  },
];

export type DialFamily = 'dark' | 'cream';

export function dialFamilyOf(faceStyle: FaceStyleId): DialFamily {
  return faceStyle === 'vintage' || faceStyle === 'vu' ? 'cream' : 'dark';
}

// A preset with a chosen glass keeps that choice everywhere. Off-glass bundles follow the theme:
// cream dials get smoked glass on light UI, dark dials get rim glass on dark UI.
export function themeDelta(preset: PresetDefinition, isLight: boolean): Partial<PresetBundle> {
  if (preset.bundle.glassVariant !== 'off') {
    return {};
  }
  if (dialFamilyOf(preset.bundle.faceStyle) === 'cream') {
    return isLight ? { glassVariant: 'smoked' } : {};
  }
  return isLight ? {} : { glassVariant: 'rim' };
}

// The Grafana color picker emits lowercase hex while some schema defaults carry
// legacy uppercase, so color comparison is case-insensitive or a re-picked default
// swatch would read as diverged.
const COLOR_KEYS: Array<keyof PresetBundle> = [
  'outerEdgeColor',
  'innerColor',
  'pivotColor',
  'needleColor',
  'unitsLabelColor',
  'tickLabelColor',
  'tickMajorColor',
  'tickMinorColor',
  'compassSouthColor',
];

function valueEquals(key: keyof PresetBundle, a: unknown, b: unknown): boolean {
  if (COLOR_KEYS.includes(key) && typeof a === 'string' && typeof b === 'string') {
    return a.toLowerCase() === b.toLowerCase();
  }
  return a === b;
}

export function applyPreset<T extends Partial<GaugeOptions>>(options: T, id: PresetId, isLight: boolean): T {
  const preset = PRESET_DEFINITIONS.find((candidate) => candidate.id === id);
  if (!preset) {
    // Clear the dead trigger so a stale id in hand-edited JSON converges instead of re-firing forever.
    return { ...options, preset: 'none' };
  }
  // Spread order is load-bearing: the bundle overrides the user's current values on bundled keys, the theme
  // delta overrides the bundle, and the trigger reset plus the applied marker sit after every spread so a
  // re-pick re-applies and the fresh marker beats the stale one. TS does not verify the returned shape;
  // both real callers pass full or partial options.
  return { ...options, ...preset.bundle, ...themeDelta(preset, isLight), preset: 'none', presetApplied: id };
}

export function bundleMatches(id: PresetId, options: Partial<GaugeOptions>, isLight: boolean): boolean {
  const preset = PRESET_DEFINITIONS.find((candidate) => candidate.id === id);
  if (!preset) {
    return false;
  }
  // A panel matches if it equals the bundle as shipped or as adjusted for the current theme, so the chip
  // reads truthfully under either theme; a pick made under the matching theme can still flip to Modified on
  // a theme change until re-picked (README). Missing keys fall back to BASE_BUNDLE, the same defaults
  // fallback this helper has always used; a stored null is divergence, not absence.
  const looks: PresetBundle[] = [preset.bundle, { ...preset.bundle, ...themeDelta(preset, isLight) }];
  return looks.some((bundle) =>
    (Object.keys(bundle) as Array<keyof PresetBundle>).every((key) =>
      valueEquals(key, options[key] === undefined ? BASE_BUNDLE[key] : options[key], bundle[key])
    )
  );
}
