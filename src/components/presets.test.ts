import {
  AXIS_DEFAULTS,
  applyPreset,
  dialFamilyOf,
  matchPreset,
  PRESET_DEFINITIONS,
  PresetBundle,
  themeDelta,
} from './presets';
import { GaugeOptions, PresetId } from './types';

const base: Partial<GaugeOptions> = { ...AXIS_DEFAULTS };

const SPEC_TABLE: Array<[PresetId, PresetBundle]> = [
  [
    'flat',
    { faceStyle: 'none', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid' },
  ],
  [
    'depth',
    { faceStyle: 'depth', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid' },
  ],
  [
    'chrome',
    {
      faceStyle: 'chrome',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vu-dark',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vu-dark-rim',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'rim',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vu-dark-smoked',
    {
      faceStyle: 'vu-dark',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'industrial',
    {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'industrial',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'compass',
    {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vintage',
    {
      faceStyle: 'vintage',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vintage-smoked',
    {
      faceStyle: 'vintage',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  ],
  [
    'vu',
    { faceStyle: 'vu', glassVariant: 'off', needleStyle: 'classic', compassRose: 'off', compassStarFinish: 'solid' },
  ],
  [
    'vu-compass',
    {
      faceStyle: 'vu',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
    },
  ],
];

describe('PRESET_DEFINITIONS', () => {
  it('pins the twelve showcase combos', () => {
    expect(PRESET_DEFINITIONS.map((preset) => [preset.id, preset.bundle] as [PresetId, PresetBundle])).toEqual(
      SPEC_TABLE
    );
  });

  it('gives non-compass rows inert rose defaults', () => {
    for (const preset of PRESET_DEFINITIONS) {
      if (preset.bundle.needleStyle !== 'compass') {
        expect(preset.bundle.compassRose).toBe('off');
        expect(preset.bundle.compassStarFinish).toBe('solid');
      }
    }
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
  });
});

describe('applyPreset', () => {
  it('rewrites only the combo axes and resets the trigger', () => {
    const options: Partial<GaugeOptions> = {
      ...base,
      minValue: 5,
      valueFontSize: 30,
      preset: 'compass',
    };
    const applied = applyPreset(options, 'compass', false);
    expect(applied.needleStyle).toBe('compass');
    expect(applied.compassRose).toBe('cardinal');
    expect(applied.compassStarFinish).toBe('solid');
    expect(applied.glassVariant).toBe('rim');
    expect(applied.preset).toBe('none');
    expect(applied.minValue).toBe(5);
    expect(applied.valueFontSize).toBe(30);
  });

  it('returns the input unchanged for an unknown id', () => {
    const options: Partial<GaugeOptions> = { ...base };
    expect(applyPreset(options, 'nope' as PresetId, false)).toBe(options);
  });
});

describe('matchPreset', () => {
  it('resolves an untouched legacy panel to the default bundle', () => {
    expect(matchPreset({}, false)).toBe('flat');
    expect(matchPreset({}, true)).toBe('flat');
  });

  it('compares against the bundle plus the current theme delta', () => {
    const lightVintage: Partial<GaugeOptions> = {
      ...AXIS_DEFAULTS,
      faceStyle: 'vintage',
      glassVariant: 'smoked',
    };
    expect(matchPreset(lightVintage, true)).toBe('vintage');
    // vintage + smoked is itself the vintage-smoked preset, so it matches on
    // every theme; the theme-switch flip needs a combo that is not standalone.
    const compassOnDark: Partial<GaugeOptions> = {
      ...AXIS_DEFAULTS,
      needleStyle: 'compass',
      compassRose: 'cardinal',
      glassVariant: 'rim',
    };
    expect(matchPreset(compassOnDark, false)).toBe('compass');
    expect(matchPreset(compassOnDark, true)).toBe('custom');
  });

  it('scopes divergence to the combo axes', () => {
    expect(matchPreset({ ...base, valueFontSize: 30 }, false)).toBe('flat');
    expect(matchPreset({ ...base, faceStyle: 'depth', needleStyle: 'industrial' }, false)).toBe('custom');
  });
});
