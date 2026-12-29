import {
  COMPASS_SOUTH_COLOR_DEFAULT,
  FACE_COLOR_DEFAULTS,
  FaceStyleId,
  FontFamilyOptions,
  FontSizes,
  GaugeOptions,
  MarkerOptions,
  NEEDLE_STYLE_DEFAULT,
  PresetChoiceId,
  PresetId,
  STATIC_DEFAULTS,
  TICK_WIDTH_MINOR_DEFAULT,
} from './types';

// The static visualization bundle every preset carries. Every key applyPreset rewrites in one pick.
// Derived from GaugeOptions so a rename, removal or type change on a bundled key fails here.
export interface PresetBundle extends Required<
  Pick<
    GaugeOptions,
    | 'showTitle'
    | 'showValue'
    | 'showTickLabels'
    | 'valueFont'
    | 'valueFontSize'
    | 'titleFont'
    | 'titleFontSize'
    | 'tickLabelFontSize'
    | 'tickFont'
    | 'animateNeedleValueTransition'
    | 'animateNeedleValueTransitionSpeed'
    | 'allowNeedleCrossLimits'
    | 'needleCrossLimitDegrees'
    | 'markerEndEnabled'
    | 'markerEndShape'
    | 'markerStartEnabled'
    | 'markerStartShape'
    | 'outerEdgeColor'
    | 'innerColor'
    | 'pivotColor'
    | 'needleColor'
    | 'unitsLabelColor'
    | 'tickLabelColor'
    | 'tickMajorColor'
    | 'tickMinorColor'
    | 'compassSouthColor'
    | 'faceStyle'
    | 'glassVariant'
    | 'needleStyle'
    | 'compassRose'
    | 'compassStarFinish'
    | 'gaugeRadius'
    | 'pivotRadius'
    | 'padding'
    | 'edgeWidth'
    | 'tickEdgeGap'
    | 'tickLengthMaj'
    | 'tickWidthMajor'
    | 'tickLengthMin'
    | 'ticknessGaugeBasis'
    | 'tickWidthMinor'
    | 'needleWidth'
    | 'needleTickGap'
    | 'needleLengthNeg'
    | 'zeroTickAngle'
    | 'maxTickAngle'
    | 'zeroNeedleAngle'
    | 'maxNeedleAngle'
    | 'valueYOffset'
    | 'titleYOffset'
    | 'formatTickLabelsWithUnit'
  >
> {}

// The static visualization bundle every preset carries, and the module default look.
// A panel that has never picked a preset (or predates presets) renders this bundle,
// so flat classic must stay equal to it or the base chip stops being truthful.
export const BASE_BUNDLE: Readonly<PresetBundle> = {
  ...STATIC_DEFAULTS,
  valueFont: FontFamilyOptions[3].value,
  valueFontSize: FontSizes[17].value,
  titleFont: FontFamilyOptions[3].value,
  titleFontSize: FontSizes[17].value,
  tickLabelFontSize: FontSizes[14].value,
  tickFont: FontFamilyOptions[3].value,
  markerEndShape: MarkerOptions[0].value,
  markerStartShape: MarkerOptions[1].value,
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
  tickWidthMinor: TICK_WIDTH_MINOR_DEFAULT,
};

export const DEFAULT_BASE: PresetChoiceId = 'flat';

export interface PresetDefinition {
  id: PresetChoiceId;
  label: string;
  bundle: Readonly<PresetBundle>;
}

export const PRESET_DEFINITIONS: readonly PresetDefinition[] = [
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
    bundle: { ...BASE_BUNDLE, needleStyle: 'compass', compassRose: 'cardinal', tickMajorColor: '#c0392b' },
  },
  {
    id: 'vu-dark-industrial',
    label: 'VU dark + industrial',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu-dark', needleStyle: 'industrial' },
  },
  {
    id: 'vu-dark-compass',
    label: 'VU dark + compass',
    bundle: { ...BASE_BUNDLE, faceStyle: 'vu-dark', needleStyle: 'compass', compassRose: 'cardinal' },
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

// Exhaustive over FaceStyleId: a new face style breaks the build until classified.
const DIAL_FAMILY: Record<FaceStyleId, DialFamily> = {
  none: 'dark',
  depth: 'dark',
  vintage: 'cream',
  chrome: 'dark',
  vu: 'cream',
  'vu-dark': 'dark',
};

export function dialFamilyOf(faceStyle: FaceStyleId): DialFamily {
  return DIAL_FAMILY[faceStyle];
}

export function findPreset(id: PresetId | undefined): PresetDefinition | undefined {
  return PRESET_DEFINITIONS.find((preset) => preset.id === id);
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

// The Grafana color picker emits lowercase hex while one schema default
// (tickMajorColor) carries legacy uppercase, so color comparison is
// case-insensitive or a re-picked default swatch would read as diverged.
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

function valueEquals(key: keyof PresetBundle, actual: unknown, expected: unknown): boolean {
  if (COLOR_KEYS.includes(key) && typeof actual === 'string' && typeof expected === 'string') {
    return actual.toLowerCase() === expected.toLowerCase();
  }
  return actual === expected;
}

export function applyPreset<T extends Partial<GaugeOptions>>(options: T, id: PresetId, isLight: boolean): T {
  const preset = findPreset(id);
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
  const preset = findPreset(id);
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
