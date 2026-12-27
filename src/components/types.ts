import { FormattedValue, SelectableValue, ThresholdsConfig } from '@grafana/data';
import { TickMapItemType } from './TickMaps/types';

export interface GaugeOptions {
  // data: PanelData | undefined;
  displayFormatted: string;
  displayValue: number | null;
  showTitle: boolean;
  showValue: boolean;
  showTickLabels: boolean;
  displayTitle: string;
  // General
  operatorName: string;
  valueYOffset: number;
  titleYOffset: number;

  // Font Settings
  valueFont: string;
  valueFontSize: number;
  titleFont: string;
  titleFontSize: number;
  tickLabelFontSize: number;
  tickFont: string;

  // preset index
  // presetIndex: number;
  // Needle Options
  animateNeedleValueTransition: boolean;
  animateNeedleValueTransitionSpeed: number;
  allowNeedleCrossLimits: boolean;
  needleCrossLimitDegrees: number;
  markerEndEnabled: boolean;
  markerEndShape: string;
  markerStartEnabled: boolean;
  markerStartShape: string;
  // limits
  minValue: number;
  maxValue: number;
  wrapValues: boolean;
  // coloring
  outerEdgeColor: string;
  innerColor: string;
  pivotColor: string;
  needleColor: string;
  unitsLabelColor: string;
  tickLabelColor: string;
  tickMajorColor: string;
  tickMinorColor: string;
  // Face styles
  faceStyle?: FaceStyleId;
  glassVariant?: GlassVariant;
  // `preset` is a one-shot apply trigger (registered; applyPreset resets it to 'none'); `presetApplied` is
  // the hidden marker of the last successfully applied preset, read only by the preset editor chip.
  preset?: PresetId;
  presetApplied?: PresetId;
  needleStyle?: NeedleStyleId;
  compassRose?: CompassRoseId;
  compassStarFinish?: CompassFinishId;
  compassSouthColor?: string;

  // Gauge Radial
  gaugeRadius: number;
  pivotRadius: number;
  padding: number;
  edgeWidth: number;
  tickEdgeGap: number;
  tickLengthMaj: number;
  tickLengthMin: number;
  ticknessGaugeBasis: number;
  tickWidthMajor: number;
  tickWidthMinor: number;
  needleWidth: number;
  needleTickGap: number;
  needleLengthNeg: number;
  // Gauge Degrees
  zeroTickAngle: number;
  maxTickAngle: number;
  zeroNeedleAngle: number;
  maxNeedleAngle: number;
  // radial
  tickSpacingMajor: number;
  tickSpacingMinor: number;
  // passed in by grafana
  panelHeight?: number;
  panelWidth?: number;
  panelId?: number;

  // tickmaps
  tickMapConfig: {
    tickMaps: TickMapItemType[];
    enabled: boolean;
  };

  // thresholds
  showThresholdBandOnGauge: boolean;
  showThresholdBandLowerRange: boolean;
  showThresholdBandMiddleRange: boolean;
  showThresholdBandUpperRange: boolean;
  //
  showThresholdStateOnValue: boolean;
  showThresholdStateOnTitle: boolean;
  showThresholdStateOnBackground: boolean;
  //
  thresholds: ThresholdsConfig | undefined;
  onTicksClamped?: (clamped: boolean) => void;
  formatTickLabelsWithUnit: boolean;
  tickLabelFormatter?: (value: number) => FormattedValue;
}

export type FaceStyleId = 'none' | 'depth' | 'vintage' | 'chrome' | 'vu' | 'vu-dark';

export const FACE_STYLE_IDS: FaceStyleId[] = ['none', 'depth', 'vintage', 'chrome', 'vu', 'vu-dark'];

export const FaceStyleOptions: SelectableValue[] = [
  { value: 'none', label: 'None' },
  { value: 'depth', label: 'Depth' },
  { value: 'vintage', label: 'Vintage' },
  { value: 'chrome', label: 'Chrome' },
  { value: 'vu', label: 'VU' },
  { value: 'vu-dark', label: 'VU Dark' },
];

export const TICK_WIDTH_MINOR_DEFAULT = 1;

export type GlassVariant = 'off' | 'rim' | 'smoked';

export type NeedleStyleId = 'classic' | 'industrial' | 'compass';

export type CompassRoseId = 'off' | 'star' | 'cardinal' | 'intercardinal';

export type CompassFinishId = 'solid' | 'twotone';

export type PresetChoiceId =
  | 'flat'
  | 'depth'
  | 'chrome'
  | 'vu-dark'
  | 'vu-dark-rim'
  | 'vu-dark-smoked'
  | 'industrial'
  | 'vu-dark-industrial'
  | 'compass'
  | 'vu-dark-compass'
  | 'vintage'
  | 'vintage-smoked'
  | 'vu'
  | 'vu-compass';

export type PresetId = 'none' | PresetChoiceId;

export const COMPASS_SOUTH_COLOR_DEFAULT = '#a9b0b6';

export const COMPASS_ROSE_OPTIONS: SelectableValue[] = [
  { label: 'Off', value: 'off' },
  { label: 'Star', value: 'star' },
  { label: 'Star + Cardinal', value: 'cardinal' },
  { label: 'Star + Cardinal + Intercardinal', value: 'intercardinal' },
];

export const COMPASS_FINISH_OPTIONS: SelectableValue[] = [
  { label: 'Solid', value: 'solid' },
  { label: 'Two-Tone', value: 'twotone' },
];

export const COMPASS_FINISH_SHOW_IF = (c: Pick<GaugeOptions, 'compassRose'>): boolean => c.compassRose !== 'off';

export const COMPASS_SOUTH_SHOW_IF = (c: Pick<GaugeOptions, 'needleStyle'>): boolean => c.needleStyle === 'compass';

export const NEEDLE_STYLE_DEFAULT: NeedleStyleId = 'classic';
export const NEEDLE_STYLE_OPTIONS: SelectableValue[] = [
  { label: 'Classic', value: 'classic' },
  { label: 'Industrial', value: 'industrial' },
  { label: 'Compass', value: 'compass' },
];
export const NEEDLE_STYLE_DESCRIPTION =
  'Classic stroked needle, or the industrial blade with metal hub cap, or the two-tone compass needle with rose. End/start markers are ignored in Industrial and Compass';
export const GLASS_DEFAULT: GlassVariant = 'off';
export const GLASS_OPTIONS: SelectableValue[] = [
  { label: 'Off', value: 'off' },
  { label: 'Rim', value: 'rim' },
  { label: 'Smoked', value: 'smoked' },
];

// Schema defaults for the colors a styled face can own; module.ts registration and
// face_styles.tsx override resolution both read these so there is one source of truth.
export const FACE_COLOR_DEFAULTS = {
  tickMajorColor: '#0099CC',
  tickMinorColor: '#000000',
  tickLabelColor: '#000000',
  unitsLabelColor: '#000000',
  needleColor: '#0099cc',
  pivotColor: '#999999',
};

// Single source of truth for the raw static-look scalars: the module.ts registrations and the preset
// BASE_BUNDLE both read these, so the curation invariant (flat classic equals the module defaults)
// holds by construction instead of by duplicated literals.
export const STATIC_DEFAULTS = {
  showTitle: false,
  showValue: true,
  showTickLabels: true,
  animateNeedleValueTransition: true,
  animateNeedleValueTransitionSpeed: 100,
  allowNeedleCrossLimits: true,
  needleCrossLimitDegrees: 5,
  markerEndEnabled: false,
  markerStartEnabled: false,
  outerEdgeColor: '#0099cc',
  innerColor: '#ffffff',
  gaugeRadius: 0,
  ticknessGaugeBasis: 200,
  pivotRadius: 0.1,
  valueYOffset: 0,
  titleYOffset: 0,
  padding: 0.05,
  edgeWidth: 0.05,
  tickEdgeGap: 0.05,
  tickLengthMaj: 0.15,
  tickWidthMajor: 5,
  tickLengthMin: 0.05,
  needleWidth: 5,
  needleTickGap: 0.05,
  needleLengthNeg: 0,
  zeroTickAngle: 60,
  maxTickAngle: 300,
  zeroNeedleAngle: 40,
  maxNeedleAngle: 320,
  formatTickLabelsWithUnit: false,
} as const;

export enum FontFamilies {
  ARIAL = 'Arial',
  HELVETICA = 'Helvetica',
  HELVETICA_NEUE = 'Helvetica Neue',
  INTER = 'Inter',
  ROBOTO = 'Roboto',
  ROBOTO_MONO = 'Roboto Mono',
}

export const FontFamilyOptions: SelectableValue[] = [
  { value: FontFamilies.ARIAL, label: 'Arial' },
  { value: FontFamilies.HELVETICA, label: 'Helvetica' },
  { value: FontFamilies.HELVETICA_NEUE, label: 'Helvetica Neue' },
  { value: FontFamilies.INTER, label: 'Inter' },
  { value: FontFamilies.ROBOTO_MONO, label: 'Roboto Mono' },
];

export const FontSizes: SelectableValue[] = [
  { value: 4, label: '4' },
  { value: 5, label: '5' },
  { value: 6, label: '6' },
  { value: 7, label: '7' },
  { value: 8, label: '8' },
  { value: 9, label: '9' },
  { value: 10, label: '10' },
  { value: 11, label: '11' },
  { value: 12, label: '12' },
  { value: 13, label: '13' },
  { value: 14, label: '14' },
  { value: 15, label: '15' },
  { value: 16, label: '16' },
  { value: 17, label: '17' },
  { value: 18, label: '18' },
  { value: 19, label: '19' },
  { value: 20, label: '20' },
  { value: 22, label: '22' },
  { value: 24, label: '24' },
  { value: 26, label: '26' },
  { value: 28, label: '28' },
  { value: 30, label: '30' },
  { value: 32, label: '32' },
  { value: 34, label: '34' },
  { value: 36, label: '36' },
  { value: 38, label: '38' },
  { value: 40, label: '40' },
  { value: 42, label: '42' },
  { value: 44, label: '44' },
  { value: 46, label: '46' },
  { value: 48, label: '48' },
  { value: 50, label: '50' },
  { value: 52, label: '52' },
  { value: 54, label: '54' },
  { value: 56, label: '56' },
  { value: 58, label: '58' },
  { value: 60, label: '60' },
  { value: 62, label: '62' },
  { value: 64, label: '64' },
  { value: 66, label: '66' },
  { value: 68, label: '68' },
  { value: 70, label: '70' },
];

export const OperatorOptions: SelectableValue[] = [
  { value: 'mean', label: 'Mean (avg)' },
  { value: 'sum', label: 'Sum' },
  { value: 'min', label: 'Min' },
  { value: 'max', label: 'Max' },
  { value: 'last', label: 'Last' },
  { value: 'lastNotNull', label: 'Last Not Null' },
  { value: 'first', label: 'First' },
  { value: 'firstNotNull', label: 'First Not Null' },
  { value: 'count', label: 'Count' },
  { value: 'allIsNull', label: 'All Is Null (boolean)' },
  { value: 'allIsZero', label: 'All Is Zero (boolean)' },
  { value: 'delta', label: 'Delta' },
  { value: 'diff', label: 'Difference' },
  { value: 'diffperc', label: 'Difference (Percent)' },
  { value: 'last_time', label: 'Time of Last Point' },
  { value: 'logmin', label: 'Log Min' },
  { value: 'name', label: 'Name' },
  { value: 'nonNullCount', label: 'Non Null Count' },
  { value: 'previousDeltaUp', label: 'Previous Delta Up' },
  { value: 'range', label: 'Range' },
  { value: 'step', label: 'Step' },
];

export interface MarkerType {
  id: number;
  name: string;
  path: string;
  viewBox: string;
}
export const Markers: MarkerType[] = [
  { id: 0, name: 'arrow', path: 'M 0,0 m -5,-5 L 5,0 L -5,5 Z', viewBox: '-5 -5 10 10' },
  { id: 1, name: 'circle', path: 'M 0, 0  m -5, 0  a 5,5 0 1,0 10,0  a 5,5 0 1,0 -10,0', viewBox: '-6 -6 12 12' },
  { id: 2, name: 'square', path: 'M 0,0 m -5,-5 L 5,-5 L 5,5 L -5,5 Z', viewBox: '-5 -5 10 10' },
  { id: 3, name: 'stub', path: 'M 0,0 m -1,-5 L 1,-5 L 1,5 L -1,5 Z', viewBox: '-1 -5 2 10' },
  { id: 4, name: 'arrow-inverse', path: 'M 0,0 m 5,5 L -5,0 L 5,-5 Z', viewBox: '-5 -5 10 10' },
];

export const MarkerOptions: SelectableValue[] = [
  { value: 'arrow', label: 'arrow' },
  { value: 'circle', label: 'circle' },
  { value: 'square', label: 'square' },
  { value: 'stub', label: 'stub' },
  { value: 'arrow-inverse', label: 'arrow-inverse' },
];

export interface ExpandedThresholdBand {
  index: number;
  min: number;
  max: number;
  color: string;
}
