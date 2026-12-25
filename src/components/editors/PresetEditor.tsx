import React from 'react';
import { SelectableValue, StandardEditorProps } from '@grafana/data';
import { Select, useTheme2 } from '@grafana/ui';
import { matchPreset, PRESET_DEFINITIONS } from '../presets';
import { GaugeOptions, PresetId } from '../types';

interface Props extends StandardEditorProps<PresetId, unknown, GaugeOptions> {}

const CUSTOM_VALUE = 'custom';

export const PresetEditor: React.FC<Props> = ({ onChange, context }) => {
  const theme = useTheme2();
  const derived = matchPreset(context.options ?? {}, theme.isLight);

  const options: Array<SelectableValue<PresetId | 'custom'>> = [
    ...PRESET_DEFINITIONS.map((preset) => ({ label: preset.label, value: preset.id })),
    { label: 'Custom', value: CUSTOM_VALUE },
  ];

  return (
    <Select
      options={options}
      value={derived}
      isClearable={false}
      onChange={(item) => {
        if (item && item.value !== CUSTOM_VALUE) {
          onChange(item.value);
        }
      }}
    />
  );
};
