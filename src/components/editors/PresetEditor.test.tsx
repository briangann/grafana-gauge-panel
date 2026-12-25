import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

const mockTheme = { isLight: false };
jest.mock('@grafana/ui', () => {
  const { getThemeById } = jest.requireActual('@grafana/data');
  return {
    ...jest.requireActual('@grafana/ui'),
    useTheme2: () => ({ ...getThemeById('dark'), isLight: mockTheme.isLight }),
  };
});

import { PresetEditor } from './PresetEditor';
import { AXIS_DEFAULTS } from '../presets';
import { GaugeOptions, PresetId } from '../types';

const renderEditor = (options: Partial<GaugeOptions>, onChange: (value?: PresetId) => void = jest.fn()) =>
  render(
    <PresetEditor
      value="none"
      onChange={onChange}
      item={{ id: 'preset', name: 'Preset' }}
      context={{ data: [], options: options as GaugeOptions }}
    />
  );

describe('PresetEditor', () => {
  beforeEach(() => {
    mockTheme.isLight = false;
  });

  it('shows the matching preset for untouched default options', () => {
    renderEditor({ ...AXIS_DEFAULTS });
    expect(screen.getByText('Flat classic')).toBeTruthy();
  });

  it('shows Custom when a combo axis diverges from every bundle', () => {
    renderEditor({ ...AXIS_DEFAULTS, faceStyle: 'depth', needleStyle: 'industrial' });
    expect(screen.getByText('Custom')).toBeTruthy();
  });

  it('derives through the theme delta', () => {
    const compassOnDark: Partial<GaugeOptions> = {
      ...AXIS_DEFAULTS,
      needleStyle: 'compass',
      compassRose: 'cardinal',
      glassVariant: 'rim',
    };
    renderEditor(compassOnDark);
    expect(screen.getByText('Compass')).toBeTruthy();
    mockTheme.isLight = true;
    renderEditor(compassOnDark);
    expect(screen.getByText('Custom')).toBeTruthy();
  });

  it('writes picks through onChange and ignores Custom', () => {
    const onChange = jest.fn();
    const { container } = renderEditor({ ...AXIS_DEFAULTS }, onChange);
    const input = container.querySelector('input')!;
    fireEvent.mouseDown(input);
    fireEvent.click(screen.getByText('Custom'));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.mouseDown(input);
    fireEvent.click(screen.getByText('Compass'));
    expect(onChange).toHaveBeenCalledWith('compass');
  });
});
