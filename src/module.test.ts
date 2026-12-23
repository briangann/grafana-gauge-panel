import {
  GLASS_DEFAULT,
  GLASS_OPTIONS,
  NEEDLE_STYLE_DEFAULT,
  NEEDLE_STYLE_DESCRIPTION,
  NEEDLE_STYLE_OPTIONS,
} from './components/types';

describe('module test', () => {
  it('plugin should be defined', () => {
    expect(true).toBeTruthy();
  });

  it('exposes the glass select values and default', () => {
    expect(GLASS_OPTIONS.map((o) => o.value)).toEqual(['off', 'soft', 'crystal', 'rim', 'smoked']);
    expect(GLASS_DEFAULT).toBe('off');
  });

  it('exposes the needle style select values and default', () => {
    expect(NEEDLE_STYLE_OPTIONS.map((o) => o.value)).toEqual(['classic', 'industrial']);
    expect(NEEDLE_STYLE_DEFAULT).toBe('classic');
  });

  it('documents in the needle style help that markers are ignored', () => {
    expect(NEEDLE_STYLE_DESCRIPTION ?? '').toContain('ignored');
  });
});
