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
    screen.getByText('Flat classic');
    screen.getByText('Preset default');
  });

  it('reads customized options as Modified with a Reset control', () => {
    renderEditor({ needleWidth: 9 });
    screen.getByText('Flat classic');
    screen.getByText('Modified');
    screen.getByRole('button', { name: /reset/i });
  });

  it('reads a legacy panel with pre-feature persisted face style as Modified', () => {
    renderEditor({ faceStyle: 'vintage', glassVariant: 'smoked' });
    screen.getByText('Flat classic');
    screen.getByText('Modified');
  });

  it('resets a legacy panel to the base preset', () => {
    const onChange = jest.fn();
    renderEditor({ needleWidth: 9 }, onChange);
    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(onChange).toHaveBeenCalledWith('flat');
  });

  it('falls back to the base preset for an unknown marker', () => {
    renderEditor({ presetApplied: 'removed-in-future' as PresetId, needleWidth: 9 });
    screen.getByText('Flat classic');
    screen.getByText('Modified');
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
    screen.getByText('Compass');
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
    screen.getByText('Vintage panel');
    screen.getByText('Preset default');
    lightRender.unmount();

    mockTheme.isLight = false;
    renderEditor(lightVintage);
    screen.getByText('Vintage panel');
    screen.getByText('Modified');
  });
});
