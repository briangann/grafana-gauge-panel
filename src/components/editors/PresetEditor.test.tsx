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

  it('reads a legacy panel without marker as the base preset default', () => {
    renderEditor({});
    expect(screen.getByText('Flat classic')).toBeTruthy();
    expect(screen.getByText('Preset default')).toBeTruthy();
  });

  it('reads customized options as Modified with a Reset control', () => {
    renderEditor({ needleWidth: 9 });
    expect(screen.getByText('Flat classic')).toBeTruthy();
    expect(screen.getByText('Modified')).toBeTruthy();
    expect(screen.getByRole('button', { name: /reset/i })).toBeTruthy();
  });

  it('reads a legacy panel with pre-feature persisted face style as Modified', () => {
    renderEditor({ faceStyle: 'vintage', glassVariant: 'smoked' });
    expect(screen.getByText('Flat classic')).toBeTruthy();
    expect(screen.getByText('Modified')).toBeTruthy();
  });

  it('resets to the applied preset', () => {
    const onChange = jest.fn();
    renderEditor({ presetApplied: 'compass', needleWidth: 9 }, onChange);
    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(onChange).toHaveBeenCalledWith('compass');
  });

  it('offers no Custom entry in the dropdown', () => {
    const { container } = renderEditor({});
    fireEvent.mouseDown(container.querySelector('input')!);
    expect(screen.queryByText('Custom')).toBeNull();
    expect(screen.getByText('Compass')).toBeTruthy();
  });

  it('writes the picked preset through onChange', () => {
    const onChange = jest.fn();
    const { container } = renderEditor({}, onChange);
    fireEvent.mouseDown(container.querySelector('input')!);
    fireEvent.click(screen.getByText('Compass'));
    expect(onChange).toHaveBeenCalledWith('compass');
  });

  it('moves the chip across a theme flip but never the select', () => {
    const lightVintage: Partial<GaugeOptions> = {
      presetApplied: 'vintage',
      faceStyle: 'vintage',
      glassVariant: 'smoked',
    };
    mockTheme.isLight = true;
    const lightRender = renderEditor(lightVintage);
    expect(screen.getByText('Vintage panel')).toBeTruthy();
    expect(screen.getByText('Preset default')).toBeTruthy();
    lightRender.unmount();

    mockTheme.isLight = false;
    renderEditor(lightVintage);
    expect(screen.getByText('Vintage panel')).toBeTruthy();
    expect(screen.getByText('Modified')).toBeTruthy();
  });
});
