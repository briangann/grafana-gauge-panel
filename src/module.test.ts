import { GLASS_DEFAULT, GLASS_OPTIONS } from './components/types';

describe('module test', () => {
  it('plugin should be defined', () => {
    expect(true).toBeTruthy();
  });

  it('exposes the glass select values and default', () => {
    expect(GLASS_OPTIONS.map((o) => o.value)).toEqual(['off', 'soft', 'crystal', 'rim', 'smoked']);
    expect(GLASS_DEFAULT).toBe('off');
  });
});
