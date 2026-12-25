import {
  CompassFinishId,
  CompassRoseId,
  FaceStyleId,
  GaugeOptions,
  GlassVariant,
  NeedleStyleId,
  PresetId,
} from './types';

export interface PresetBundle {
  faceStyle: FaceStyleId;
  glassVariant: GlassVariant;
  needleStyle: NeedleStyleId;
  compassRose: CompassRoseId;
  compassStarFinish: CompassFinishId;
}

export interface PresetDefinition {
  id: PresetId;
  label: string;
  bundle: PresetBundle;
}

export const PRESET_DEFINITIONS: PresetDefinition[] = [
  {
    id: 'flat',
    label: 'Flat classic',
    bundle: {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'depth',
    label: 'Depth polished',
    bundle: {
      faceStyle: 'depth',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'chrome',
    label: 'Chrome automotive',
    bundle: {
      faceStyle: 'chrome',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vu-dark',
    label: 'VU dark dial',
    bundle: {
      faceStyle: 'vu-dark',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vu-dark-rim',
    label: 'VU dark + rim',
    bundle: {
      faceStyle: 'vu-dark',
      glassVariant: 'rim',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vu-dark-smoked',
    label: 'VU dark + smoked',
    bundle: {
      faceStyle: 'vu-dark',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'industrial',
    label: 'Industrial',
    bundle: {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'industrial',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'compass',
    label: 'Compass',
    bundle: {
      faceStyle: 'none',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vintage',
    label: 'Vintage panel',
    bundle: {
      faceStyle: 'vintage',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vintage-smoked',
    label: 'Vintage smoked',
    bundle: {
      faceStyle: 'vintage',
      glassVariant: 'smoked',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vu',
    label: 'VU backlit',
    bundle: {
      faceStyle: 'vu',
      glassVariant: 'off',
      needleStyle: 'classic',
      compassRose: 'off',
      compassStarFinish: 'solid',
    },
  },
  {
    id: 'vu-compass',
    label: 'VU compass',
    bundle: {
      faceStyle: 'vu',
      glassVariant: 'off',
      needleStyle: 'compass',
      compassRose: 'cardinal',
      compassStarFinish: 'solid',
    },
  },
];

export const AXIS_DEFAULTS: PresetBundle = {
  faceStyle: 'none',
  glassVariant: 'off',
  needleStyle: 'classic',
  compassRose: 'off',
  compassStarFinish: 'solid',
};

export type DialFamily = 'dark' | 'cream';

export function dialFamilyOf(faceStyle: FaceStyleId): DialFamily {
  return faceStyle === 'vintage' || faceStyle === 'vu' ? 'cream' : 'dark';
}

export function themeDelta(preset: PresetDefinition, isLight: boolean): Partial<PresetBundle> {
  if (preset.bundle.glassVariant !== 'off') {
    return {};
  }
  if (dialFamilyOf(preset.bundle.faceStyle) === 'cream') {
    return isLight ? { glassVariant: 'smoked' } : {};
  }
  return isLight ? {} : { glassVariant: 'rim' };
}

const AXIS_KEYS: Array<keyof PresetBundle> = [
  'faceStyle',
  'glassVariant',
  'needleStyle',
  'compassRose',
  'compassStarFinish',
];

function axesMatch(bundle: PresetBundle, options: Partial<GaugeOptions>): boolean {
  return AXIS_KEYS.every((key) => (options[key] ?? AXIS_DEFAULTS[key]) === bundle[key]);
}

export function applyPreset<T extends Partial<GaugeOptions>>(options: T, id: PresetId, isLight: boolean): T {
  const preset = PRESET_DEFINITIONS.find((candidate) => candidate.id === id);
  if (!preset) {
    return options;
  }
  return { ...options, ...preset.bundle, ...themeDelta(preset, isLight), preset: 'none' };
}

export function matchPreset(options: Partial<GaugeOptions>, isLight: boolean): PresetId | 'custom' {
  for (const preset of PRESET_DEFINITIONS) {
    const adjusted: PresetBundle = { ...preset.bundle, ...themeDelta(preset, isLight) };
    if (axesMatch(preset.bundle, options) || axesMatch(adjusted, options)) {
      return preset.id;
    }
  }
  return 'custom';
}
