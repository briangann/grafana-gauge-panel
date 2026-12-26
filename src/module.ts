import { FieldConfigProperty, PanelPlugin } from '@grafana/data';
import { GaugePanel } from './components/GaugePanel';
import {
  COMPASS_FINISH_OPTIONS,
  COMPASS_FINISH_SHOW_IF,
  COMPASS_ROSE_OPTIONS,
  COMPASS_SOUTH_COLOR_DEFAULT,
  COMPASS_SOUTH_SHOW_IF,
  FACE_COLOR_DEFAULTS,
  FaceStyleOptions,
  GLASS_DEFAULT,
  GLASS_OPTIONS,
  TICK_WIDTH_MINOR_DEFAULT,
  FontFamilyOptions,
  FontSizes,
  GaugeOptions,
  MarkerOptions,
  NEEDLE_STYLE_DEFAULT,
  NEEDLE_STYLE_DESCRIPTION,
  NEEDLE_STYLE_OPTIONS,
  OperatorOptions,
  STATIC_DEFAULTS,
} from 'components/types';
import { PanelMigrationHandler } from './migrations';
import { TickMapEditor } from 'components/TickMaps/TickMapEditor';
import { TickMapItemType } from 'components/TickMaps/types';
import { RangeEditor } from 'components/editors/RangeEditor';
import { PresetEditor } from 'components/editors/PresetEditor';

export const plugin = new PanelPlugin<GaugeOptions>(GaugePanel)
  .setMigrationHandler(PanelMigrationHandler)
  .useFieldConfig({
    disableStandardOptions: [
      FieldConfigProperty.Color,
      FieldConfigProperty.Links,
      FieldConfigProperty.Max,
      FieldConfigProperty.Min,
      FieldConfigProperty.NoValue,
    ],
    standardOptions: {
      [FieldConfigProperty.Unit]: {
        defaultValue: 'short',
      },
      [FieldConfigProperty.Decimals]: {},
      [FieldConfigProperty.Mappings]: {},
    },
  })
  .setPanelOptions((builder) => {
    builder
      // Presets
      .addCustomEditor({
        id: 'preset',
        name: 'Preset',
        path: 'preset',
        defaultValue: 'none',
        category: ['Presets'],
        description:
          'Apply the preset full static look in one pick: face, glass, needle, rose, colors, fonts, geometry, angles, markers',
        editor: PresetEditor,
      })
      // General Settings
      .addBooleanSwitch({
        name: 'Show Display Name on Gauge',
        path: 'showTitle',
        defaultValue: STATIC_DEFAULTS.showTitle,
        category: ['Standard options'],
        description: 'Show the field or series name above the value on the gauge',
      })
      .addBooleanSwitch({
        name: 'Show Value on Gauge',
        path: 'showValue',
        defaultValue: STATIC_DEFAULTS.showValue,
        category: ['Standard options'],
        description: 'Show the numeric value on the gauge',
      })
      .addBooleanSwitch({
        name: 'Show Tick Labels',
        path: 'showTickLabels',
        defaultValue: STATIC_DEFAULTS.showTickLabels,
        category: ['Standard options'],
        description: 'Show numeric labels next to the major ticks',
      })
      // stat (operator)
      .addSelect({
        name: 'Stat',
        path: 'operatorName',
        description: 'Statistic to display',
        category: ['Standard options'],
        defaultValue: OperatorOptions[0].value,
        settings: {
          options: OperatorOptions,
        },
      })
      // Face style
      .addSelect({
        name: 'Face Style',
        path: 'faceStyle',
        description: 'Physical face treatment: bezel, dial and lighting',
        category: ['Standard options'],
        defaultValue: 'none',
        settings: {
          options: FaceStyleOptions,
        },
      })

      // Glass overlay
      .addSelect({
        name: 'Glass',
        path: 'glassVariant',
        description: 'Glass overlay layered over any face style',
        category: ['Standard options'],
        defaultValue: GLASS_DEFAULT,
        settings: {
          options: GLASS_OPTIONS,
        },
      })

      // Font Settings
      .addSelect({
        name: 'Display Name Font',
        path: 'titleFont',
        description: 'Font used for the display name shown above the value',
        category: ['Font Settings'],
        defaultValue: FontFamilyOptions[3].value,
        settings: {
          options: FontFamilyOptions,
        },
      })
      .addSelect({
        name: 'Display Name Font Size',
        path: 'titleFontSize',
        description: 'Font size of the display name',
        category: ['Font Settings'],
        defaultValue: FontSizes[17].value,
        settings: {
          options: FontSizes,
        },
      })
      .addSelect({
        name: 'Value Font',
        path: 'valueFont',
        description: 'The font of the value text, at the bottom of the gauge',
        category: ['Font Settings'],
        defaultValue: FontFamilyOptions[3].value,
        settings: {
          options: FontFamilyOptions,
        },
      })
      .addSelect({
        name: 'Value Font Size',
        path: 'valueFontSize',
        description: 'Font Size of Value',
        category: ['Font Settings'],
        defaultValue: FontSizes[17].value,
        settings: {
          options: FontSizes,
        },
      })
      // tickFont
      .addSelect({
        name: 'Tick Label Font',
        path: 'tickFont',
        description: 'The font of the tick labels',
        category: ['Font Settings'],
        defaultValue: FontFamilyOptions[3].value,
        settings: {
          options: FontFamilyOptions,
        },
      })
      // tickLabelFontSize
      .addSelect({
        name: 'Tick Label Font Size',
        path: 'tickLabelFontSize',
        description: 'Font Size of Value Displayed',
        category: ['Font Settings'],
        defaultValue: FontSizes[14].value,
        settings: {
          options: FontSizes,
        },
      })

      // needleStyle
      .addSelect({
        name: 'Needle Style',
        path: 'needleStyle',
        description: NEEDLE_STYLE_DESCRIPTION,
        category: ['Needle Options'],
        defaultValue: NEEDLE_STYLE_DEFAULT,
        settings: {
          options: NEEDLE_STYLE_OPTIONS,
        },
      })

      // compassRose
      .addSelect({
        name: 'Compass Rose',
        path: 'compassRose',
        description: 'Dial rose behind the needle: bare star, with cardinal or intercardinal letters',
        category: ['Needle Options'],
        defaultValue: 'off',
        settings: {
          options: COMPASS_ROSE_OPTIONS,
        },
      })

      // compassStarFinish
      .addSelect({
        name: 'Rose Star Finish',
        path: 'compassStarFinish',
        description: 'Star point painting: solid fill, or two-tone halves per point',
        category: ['Needle Options'],
        defaultValue: 'solid',
        showIf: COMPASS_FINISH_SHOW_IF,
        settings: {
          options: COMPASS_FINISH_OPTIONS,
        },
      })

      // animateNeedleValueTransition
      .addBooleanSwitch({
        name: 'Animate Needle Transition',
        path: 'animateNeedleValueTransition',
        defaultValue: STATIC_DEFAULTS.animateNeedleValueTransition,
        category: ['Needle Options'],
        description: 'Animate needle when value changes',
      })
      // animateNeedleValueTransitionSpeed
      .addNumberInput({
        name: 'Transition Speed (MS)',
        path: 'animateNeedleValueTransitionSpeed',
        description: 'How fast to move the needle when value changes in milliseconds, default is 500',
        defaultValue: STATIC_DEFAULTS.animateNeedleValueTransitionSpeed,
        settings: {
          placeHolder: '100',
          min: 50,
          integer: true,
        },
        category: ['Needle Options'],
        showIf: (c) => c.animateNeedleValueTransition === true,
      })
      // toggle ability to bury the needle (below min, beyond max)
      .addBooleanSwitch({
        name: 'Allow Crossing Limits',
        path: 'allowNeedleCrossLimits',
        defaultValue: STATIC_DEFAULTS.allowNeedleCrossLimits,
        category: ['Needle Options'],
        description: 'Allow needle to render below and above limits',
      })
      .addNumberInput({
        name: 'Needle Cross Limit Degrees',
        path: 'needleCrossLimitDegrees',
        description: 'How many degrees to cross below and above minimum and maximum limit, default is 5 degrees',
        defaultValue: STATIC_DEFAULTS.needleCrossLimitDegrees,
        settings: {
          placeHolder: '5',
          min: 0,
          integer: true,
        },
        category: ['Needle Options'],
        showIf: (c) => c.allowNeedleCrossLimits === true,
      })

      .addNumberInput({
        name: 'Needle Width',
        path: 'needleWidth',
        description: 'Width of Needle, default is 5',
        defaultValue: STATIC_DEFAULTS.needleWidth,
        settings: {
          placeHolder: '5',
          min: 1,
          integer: true,
        },
        category: ['Needle Options'],
      })
      // markerEndEnabled
      .addBooleanSwitch({
        name: 'Show End Marker',
        path: 'markerEndEnabled',
        defaultValue: STATIC_DEFAULTS.markerEndEnabled,
        category: ['Needle Options'],
        description: 'Display a marker at end of needle',
      })
      // markerEndShape
      .addSelect({
        name: 'End Marker Shape',
        path: 'markerEndShape',
        description: 'Shape used at the end of the needle',
        category: ['Needle Options'],
        defaultValue: MarkerOptions[0].value,
        settings: {
          options: MarkerOptions,
        },
        showIf: (c) => c.markerEndEnabled === true,
      })
      // markerStartEnabled
      .addBooleanSwitch({
        name: 'Show Start Marker',
        path: 'markerStartEnabled',
        defaultValue: STATIC_DEFAULTS.markerStartEnabled,
        category: ['Needle Options'],
        description: 'Display a marker at beginning of needle',
      })
      // markerStartShape
      .addSelect({
        name: 'Start Marker Shape',
        path: 'markerStartShape',
        description: 'Shape used at the end of the needle',
        category: ['Needle Options'],
        defaultValue: MarkerOptions[1].value,
        settings: {
          options: MarkerOptions,
        },
        showIf: (c) => c.markerStartEnabled === true,
      })
      // Limits
      .addCustomEditor({
        name: 'Minimum Value',
        id: 'minValue',
        path: 'minValue',
        description: 'Minimum value displayed by the gauge (left side). Changing this auto-adjusts tick spacing.',
        defaultValue: 0,
        editor: RangeEditor,
        category: ['Limits'],
      })
      .addCustomEditor({
        name: 'Maximum Value',
        id: 'maxValue',
        path: 'maxValue',
        description: 'Maximum value displayed by the gauge (right side). Changing this auto-adjusts tick spacing.',
        defaultValue: 100,
        editor: RangeEditor,
        category: ['Limits'],
      })
      .addBooleanSwitch({
        name: 'Wrap Values to Range',
        path: 'wrapValues',
        defaultValue: false,
        category: ['Limits'],
        description: 'Wrap out-of-range values using modulo arithmetic (e.g., -90 becomes 270 for a 0-360 compass)',
      })

      // Coloring
      .addColorPicker({
        name: 'Outer Edge',
        path: 'outerEdgeColor',
        category: ['Coloring'],
        defaultValue: STATIC_DEFAULTS.outerEdgeColor,
        description: 'Color of the outer circle',
      })
      .addColorPicker({
        name: 'Inner (Face)',
        path: 'innerColor',
        category: ['Coloring'],
        defaultValue: STATIC_DEFAULTS.innerColor,
        description: 'Color of the gauge face',
      })
      .addColorPicker({
        name: 'Pivot',
        path: 'pivotColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.pivotColor,
        description: 'Color of the central pivot circle',
      })
      .addColorPicker({
        name: 'Needle',
        path: 'needleColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.needleColor,
        description: 'Color of the needle',
      })
      .addColorPicker({
        name: 'Needle South Color',
        path: 'compassSouthColor',
        category: ['Coloring'],
        defaultValue: COMPASS_SOUTH_COLOR_DEFAULT,
        description: 'Color of the compass needle south half',
        showIf: COMPASS_SOUTH_SHOW_IF,
      })
      .addColorPicker({
        name: 'Units Label',
        path: 'unitsLabelColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.unitsLabelColor,
        description: 'The color of the units text, at the bottom of the gauge',
      })
      .addColorPicker({
        name: 'Tick Label',
        path: 'tickLabelColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.tickLabelColor,
        description: 'The color of the tick labels',
      })
      .addColorPicker({
        name: 'Tick Major',
        path: 'tickMajorColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.tickMajorColor,
        description: 'Color of the major ticks',
      })
      .addColorPicker({
        name: 'Tick Minor',
        path: 'tickMinorColor',
        category: ['Coloring'],
        defaultValue: FACE_COLOR_DEFAULTS.tickMinorColor,
        description: 'Color of the minor ticks',
      })

      // Radial Customization
      .addNumberInput({
        name: 'Radius',
        path: 'gaugeRadius',
        description: 'The radius of the gauge in pixels (0 for autoscaling)',
        defaultValue: STATIC_DEFAULTS.gaugeRadius,
        settings: {
          placeHolder: '0',
          min: 0,
          integer: true,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tickness Gauge Basis',
        path: 'ticknessGaugeBasis',
        description: 'Scaling factor for ticks',
        defaultValue: STATIC_DEFAULTS.ticknessGaugeBasis,
        settings: {
          placeHolder: '200',
          min: 1,
          integer: true,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Pivot Radius',
        path: 'pivotRadius',
        description:
          "Size of the central 'pivot' circle, on which the needle sits, as a percentage of the gauge radius",
        defaultValue: STATIC_DEFAULTS.pivotRadius,
        settings: {
          placeHolder: '0.1',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      // valueYOffset
      .addNumberInput({
        name: 'Value Y-Offset (Vertical)',
        path: 'valueYOffset',
        description:
          'Adjust the displayed value up or down the Y-Axis, use negative value to move up, positive for down',
        defaultValue: STATIC_DEFAULTS.valueYOffset,
        settings: {
          integer: true,
        },
        category: ['Radial Customization'],
      })
      // titleYOffset
      .addNumberInput({
        name: 'Display Name Y-Offset (Vertical)',
        path: 'titleYOffset',
        description: 'Adjust the display name up or down the Y-Axis, use negative value to move up, positive for down',
        defaultValue: STATIC_DEFAULTS.titleYOffset,
        settings: {
          integer: true,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Padding',
        path: 'padding',
        description:
          'Padding between gauge radius and the outer circle of the gauge, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.padding,
        settings: {
          placeHolder: '0.05',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Edge Width',
        path: 'edgeWidth',
        description: 'The thickness of the circle around the edge of the gauge, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.edgeWidth,
        settings: {
          placeHolder: '0.05',
          min: 0,
          step: 0.05,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tick Edge Gap',
        path: 'tickEdgeGap',
        description: 'Spacing between ticks and the outer circle, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.tickEdgeGap,
        settings: {
          placeHolder: '0.05',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tick Length Major',
        path: 'tickLengthMaj',
        description: 'Length of the major ticks, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.tickLengthMaj,
        settings: {
          placeHolder: '0.15',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tick Width Major',
        path: 'tickWidthMajor',
        description: 'Width of the major ticks in pixels',
        defaultValue: STATIC_DEFAULTS.tickWidthMajor,
        settings: {
          placeHolder: '5',
          min: 0,
          integer: true,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tick Length Minor',
        path: 'tickLengthMin',
        description: 'Length of the minor ticks, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.tickLengthMin,
        settings: {
          placeHolder: '0.05',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Tick Width Minor',
        path: 'tickWidthMinor',
        description: 'Width of the minor ticks in pixels',
        defaultValue: TICK_WIDTH_MINOR_DEFAULT,
        settings: {
          placeHolder: '1',
          min: 0,
          integer: true,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Needle Tick Gap',
        path: 'needleTickGap',
        description: 'Spacing between ticks the needle end, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.needleTickGap,
        settings: {
          placeHolder: '0.05',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      .addNumberInput({
        name: 'Needle Length Stem',
        path: 'needleLengthNeg',
        description:
          'Length of the needle section extending beyond the centre of the gauge, as a percentage of the gauge radius',
        defaultValue: STATIC_DEFAULTS.needleLengthNeg,
        settings: {
          placeHolder: '0',
          min: 0,
          integer: false,
        },
        category: ['Radial Customization'],
      })
      // Gauge Degrees
      .addNumberInput({
        name: 'Zero Tick Angle',
        path: 'zeroTickAngle',
        description: 'Angle where the tick value (0) starts (default 60)',
        defaultValue: STATIC_DEFAULTS.zeroTickAngle,
        settings: {
          placeHolder: '60',
          min: 0,
          integer: false,
        },
        category: ['Gauge Degrees'],
      })
      .addNumberInput({
        name: 'Max Tick Angle',
        path: 'maxTickAngle',
        description: 'Angle where the tick value ends (default 300)',
        defaultValue: STATIC_DEFAULTS.maxTickAngle,
        settings: {
          placeHolder: '300',
          min: 0,
          integer: false,
        },
        category: ['Gauge Degrees'],
      })
      .addNumberInput({
        name: 'Zero Needle Angle',
        path: 'zeroNeedleAngle',
        description: 'Angle where needle is at minimum value (default 40)',
        defaultValue: STATIC_DEFAULTS.zeroNeedleAngle,
        settings: {
          placeHolder: '40',
          min: 0,
          integer: false,
        },
        category: ['Gauge Degrees'],
      })
      .addNumberInput({
        name: 'Max Needle Angle',
        path: 'maxNeedleAngle',
        description: 'Angle where needle is at maximum value (default 320)',
        defaultValue: STATIC_DEFAULTS.maxNeedleAngle,
        settings: {
          placeHolder: '320',
          min: 0,
          integer: false,
        },
        category: ['Gauge Degrees'],
      })
      // Gauge Readings
      .addNumberInput({
        name: 'Tick Spacing Minor',
        path: 'tickSpacingMinor',
        description: 'The numeric spacing of the minor increment ticks',
        defaultValue: 1,
        settings: {
          placeHolder: '1',
          min: 0.001,
          integer: false,
        },
        category: ['Gauge Readings'],
      })
      .addNumberInput({
        name: 'Tick Spacing Major',
        path: 'tickSpacingMajor',
        description: 'The numeric spacing of the major increment ticks',
        defaultValue: 10,
        settings: {
          placeHolder: '10',
          min: 0.001,
          integer: false,
        },
        category: ['Gauge Readings'],
      })
      .addBooleanSwitch({
        name: 'Format Tick Labels with Unit',
        path: 'formatTickLabelsWithUnit',
        defaultValue: STATIC_DEFAULTS.formatTickLabelsWithUnit,
        category: ['Gauge Readings'],
        description: 'Format tick labels using the configured unit (e.g., 100000000 displays as 100 MB/s)',
      })
      // tick maps (value to text mapping)
      .addCustomEditor({
        name: 'Tick Maps',
        id: 'tickMapConfig',
        path: 'tickMapConfig',
        editor: TickMapEditor,
        defaultValue: {
          tickMaps: [] as TickMapItemType[],
        },
        category: ['Tick Maps'],
      })
      // threshold options
      .addBooleanSwitch({
        name: 'Show Threshold Band On Gauge',
        path: 'showThresholdBandOnGauge',
        defaultValue: false,
        category: ['Thresholds'],
        description: 'Thresholds are displayed as a band on face of gauge along the needle arc',
      })
      .addBooleanSwitch({
        name: 'Show Lower Range',
        path: 'showThresholdBandLowerRange',
        defaultValue: true,
        category: ['Thresholds'],
        description: 'Lower threshold is displayed on band',
        showIf: (c) => c.showThresholdBandOnGauge === true,
      })
      .addBooleanSwitch({
        name: 'Show Middle Range',
        path: 'showThresholdBandMiddleRange',
        defaultValue: true,
        category: ['Thresholds'],
        description: 'Middle thresholds are displayed on band',
        showIf: (c) => c.showThresholdBandOnGauge === true,
      })
      .addBooleanSwitch({
        name: 'Show Upper Range',
        path: 'showThresholdBandUpperRange',
        defaultValue: true,
        category: ['Thresholds'],
        description: 'Upper threshold is displayed on band',
        showIf: (c) => c.showThresholdBandOnGauge === true,
      })
      .addBooleanSwitch({
        name: 'Show Threshold State on Background',
        path: 'showThresholdStateOnBackground',
        defaultValue: false,
        category: ['Thresholds'],
        description: 'Gauge face color changes to state of threshold',
      })
      .addBooleanSwitch({
        name: 'Show Threshold State on Value',
        path: 'showThresholdStateOnValue',
        defaultValue: false,
        category: ['Thresholds'],
        description: 'Displayed value color changes to state of threshold',
      })
      .addBooleanSwitch({
        name: 'Show Threshold State on Title',
        path: 'showThresholdStateOnTitle',
        defaultValue: false,
        category: ['Thresholds'],
        description: 'Displayed title color changes to state of threshold',
      });
  });
