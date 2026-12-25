import {
  COMPASS_FINISH_OPTIONS,
  COMPASS_FINISH_SHOW_IF,
  COMPASS_ROSE_OPTIONS,
  COMPASS_SOUTH_SHOW_IF,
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
    expect(NEEDLE_STYLE_OPTIONS.map((o) => o.value)).toEqual(['classic', 'industrial', 'compass']);
    expect(NEEDLE_STYLE_DEFAULT).toBe('classic');
  });

  it('exposes the compass rose and star finish select values', () => {
    expect(COMPASS_ROSE_OPTIONS.map((o) => o.value)).toEqual(['off', 'star', 'cardinal', 'intercardinal']);
    expect(COMPASS_FINISH_OPTIONS.map((o) => o.value)).toEqual(['solid', 'twotone']);
  });

  it('hides the star finish select when the rose is off', () => {
    expect(COMPASS_FINISH_SHOW_IF({ compassRose: 'off' })).toBe(false);
    expect(COMPASS_FINISH_SHOW_IF({ compassRose: 'star' })).toBe(true);
  });

  it('hides the south color picker unless the needle style is compass', () => {
    expect(COMPASS_SOUTH_SHOW_IF({ needleStyle: 'compass' })).toBe(true);
    expect(COMPASS_SOUTH_SHOW_IF({ needleStyle: 'classic' })).toBe(false);
  });

  it('documents in the needle style help that markers are ignored', () => {
    expect(NEEDLE_STYLE_DESCRIPTION ?? '').toContain('ignored');
  });
});
