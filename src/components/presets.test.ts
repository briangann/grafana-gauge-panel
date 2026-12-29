import {
  applyPreset,
  BASE_BUNDLE,
  bundleMatches,
  DEFAULT_BASE,
  dialFamilyOf,
  PRESET_DEFINITIONS,
  PresetBundle,
  themeDelta,
} from './presets';
import {
  COMPASS_SOUTH_COLOR_DEFAULT,
  FACE_COLOR_DEFAULTS,
  FontFamilyOptions,
  FontSizes,
  GaugeOptions,
  NEEDLE_STYLE_DEFAULT,
  PresetId,
  TICK_WIDTH_MINOR_DEFAULT,
} from './types';

const IDENTITY_KEYS: Array<keyof PresetBundle> = [
  'faceStyle',
  'glassVariant',
  'needleStyle',
  'compassRose',
  'compassStarFinish',
  'tickMajorColor',
];

const NON_IDENTITY_KEYS: Array<keyof PresetBundle> = (Object.keys(BASE_BUNDLE) as Array<keyof PresetBundle>).filter(
  (key) => !IDENTITY_KEYS.includes(key)
);

const SPEC_TABLE: Array<[PresetId, string, Partial<PresetBundle>]> = [
  [
    'flat',
    'Flat classic',
    { faceStyle: 'none', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid', tickMajorColor: '#0099CC' },
  ],
  [
    'depth',
    'Depth polished',
    { faceStyle: 'depth', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid', tickMajorColor: '#0099CC' },
  ],
  [
    'chrome',
    'Chrome automotive',
    {
      faceStyle: 'chrome',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vu-dark',
    'VU dark dial',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vu-dark-rim',
    'VU dark + rim',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'rim',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vu-dark-smoked',
    'VU dark + smoked',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'industrial',
    'Industrial',
    {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'industrial',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'compass',
    'Compass',
    {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
      tickMajorColor: '#c0392b',
    },
  ],
  [
    'vu-dark-industrial',
    'VU dark + industrial',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'off',
      needleStyle: 'industrial',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vu-dark-compass',
    'VU dark + compass',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vintage',
    'Vintage panel',
    {
      faceStyle: 'vintage',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vintage-smoked',
    'Vintage smoked',
    {
      faceStyle: 'vintage',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
  [
    'vu',
    'VU backlit',
    { faceStyle: 'vu', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid', tickMajorColor: '#0099CC' },
  ],
  [
    'vu-compass',
    'VU compass',
    {
      faceStyle: 'vu',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
      tickMajorColor: '#0099CC',
    },
  ],
];

describe('BASE_BUNDLE', () => {
  it('equals the module default bundle', () => {
    expect(BASE_BUNDLE).toEqual({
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
      markerEndShape: 'arrow',
      markerStartEnabled: false,
      markerStartShape: 'circle',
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
    });
  });
});

describe('PRESET_DEFINITIONS', () => {
  it('pins the fourteen preset definitions', () => {
    expect(
      PRESET_DEFINITIONS.map((preset) => [
        preset.id,
        preset.label,
        Object.fromEntries(IDENTITY_KEYS.map((key) => [key, preset.bundle[key]] as const)),
      ])
    ).toEqual(SPEC_TABLE);
  });

  it('keeps non-identity keys at the base bundle', () => {
    for (const preset of PRESET_DEFINITIONS) {
      for (const key of NON_IDENTITY_KEYS) {
        expect(preset.bundle[key]).toBe(BASE_BUNDLE[key]);
      }
    }
  });

  it('defaults the base preset to flat classic', () => {
    expect(DEFAULT_BASE).toBe('flat');
  });
});

describe('dialFamilyOf', () => {
  it('splits cream dials from dark dials', () => {
    expect(dialFamilyOf('vintage')).toBe('cream');
    expect(dialFamilyOf('vu')).toBe('cream');
    expect(dialFamilyOf('vu-dark')).toBe('dark');
    expect(dialFamilyOf('chrome')).toBe('dark');
    expect(dialFamilyOf('none')).toBe('dark');
  });
});

describe('themeDelta', () => {
  it('tunes glass only for off-glass bundles', () => {
    const vintage = PRESET_DEFINITIONS.find((p) => p.id === 'vintage')!;
    expect(themeDelta(vintage, true)).toEqual({ glassVariant: 'smoked' });
    expect(themeDelta(vintage, false)).toEqual({});
    const rimmed = PRESET_DEFINITIONS.find((p) => p.id === 'vu-dark-rim')!;
    expect(themeDelta(rimmed, true)).toEqual({});
    expect(themeDelta(rimmed, false)).toEqual({});
    const darkIndustrial = PRESET_DEFINITIONS.find((p) => p.id === 'vu-dark-industrial')!;
    expect(themeDelta(darkIndustrial, true)).toEqual({});
    expect(themeDelta(darkIndustrial, false)).toEqual({ glassVariant: 'rim' });
  });
});

describe('applyPreset', () => {
  it('writes the full bundle, the theme delta, the marker and resets the trigger', () => {
    const options: Partial<GaugeOptions> = { minValue: 5, valueFontSize: 30, preset: 'compass' };
    expect(applyPreset(options, 'compass', false)).toEqual({
      ...BASE_BUNDLE,
      glassVariant: 'rim',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      tickMajorColor: '#c0392b',
      minValue: 5,
      preset: 'none',
      presetApplied: 'compass',
    });
  });

  it('clears an unknown trigger so stale ids converge', () => {
    const options: Partial<GaugeOptions> = { preset: 'ghost' as PresetId };
    expect(applyPreset(options, 'nope' as PresetId, false)).toEqual({ ...options, preset: 'none' });
  });
});

describe('bundleMatches', () => {
  it('matches a freshly applied preset and the untouched base look', () => {
    const applied = applyPreset({}, 'compass', false);
    expect(bundleMatches('compass', applied, false)).toBe(true);
    expect(bundleMatches('flat', {}, false)).toBe(true);
  });

  it('diverges on one bundled non-color field', () => {
    expect(bundleMatches('flat', { ...BASE_BUNDLE, needleWidth: 9 }, false)).toBe(false);
  });

  it('compares colors case-insensitively', () => {
    const upper = FACE_COLOR_DEFAULTS.needleColor.toUpperCase();
    expect(bundleMatches('flat', { ...BASE_BUNDLE, needleColor: upper }, false)).toBe(true);
  });

  it('ignores data-coupled keys', () => {
    expect(bundleMatches('flat', { ...BASE_BUNDLE, minValue: 5, showThresholdBandOnGauge: true }, false)).toBe(true);
  });

  it('matches through the theme-adjusted glass', () => {
    const lightVintage = applyPreset({}, 'vintage', true);
    expect(bundleMatches('vintage', lightVintage, true)).toBe(true);
    expect(bundleMatches('vintage', lightVintage, false)).toBe(false);
  });

  it('treats a stored null as divergence, not absence', () => {
    const corrupt = { ...BASE_BUNDLE, needleWidth: null } as unknown as Partial<GaugeOptions>;
    expect(bundleMatches('flat', corrupt, false)).toBe(false);
  });

  it('returns false for an unknown id', () => {
    expect(bundleMatches('nope' as PresetId, {}, false)).toBe(false);
  });
});
