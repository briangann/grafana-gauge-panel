import React from 'react';
import { SelectableValue, StandardEditorProps } from '@grafana/data';
import { Button, Select, Text, useTheme2 } from '@grafana/ui';
import { bundleMatches, DEFAULT_BASE, PRESET_DEFINITIONS } from '../presets';
import { GaugeOptions, PresetId } from '../types';

interface Props extends StandardEditorProps<PresetId, unknown, GaugeOptions> {}

export const PresetEditor: React.FC<Props> = ({ onChange, context }) => {
  const theme = useTheme2();
  const options: Partial<GaugeOptions> = context.options ?? {};
  const applied = options.presetApplied;
  const base: PresetId = applied && PRESET_DEFINITIONS.some((preset) => preset.id === applied) ? applied : DEFAULT_BASE;
  const pristine = bundleMatches(base, options, theme.isLight);

  const selectOptions: Array<SelectableValue<PresetId>> = PRESET_DEFINITIONS.map((preset) => ({
    label: preset.label,
    value: preset.id,
  }));

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Select
        options={selectOptions}
        value={base}
        isClearable={false}
        onChange={(item) => item && onChange(item.value)}
      />
      {pristine ? (
        <Text color="secondary">Preset default</Text>
      ) : (
        <>
          <Text color="secondary">Modified</Text>
          <Button size="sm" variant="secondary" onClick={() => onChange(base)}>
            Reset
          </Button>
        </>
      )}
    </div>
  );
};
