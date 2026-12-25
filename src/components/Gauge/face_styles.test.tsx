import React from 'react';

import { render } from '@testing-library/react';

import { FACE_COLOR_DEFAULTS, FACE_STYLE_IDS, GaugeOptions, GlassVariant } from '../types';
import {
  FaceStyleIds,
  facePaletteFor,
  faceTickWidthMinor,
  makeFaceStyleIds,
  mixHex,
  renderFaceStyleDefs,
  renderGlassOverlay,
  renderGlassVariant,
  resolveFaceColors,
} from './face_styles';

const EDGE_COLORS = { outerEdgeColor: '#0099cc', innerColor: '#ffffff' };

const baseOptions = (over: Partial<GaugeOptions> = {}): GaugeOptions =>
  ({
    tickMajorColor: FACE_COLOR_DEFAULTS.tickMajorColor,
    tickMinorColor: FACE_COLOR_DEFAULTS.tickMinorColor,
    tickLabelColor: FACE_COLOR_DEFAULTS.tickLabelColor,
    unitsLabelColor: FACE_COLOR_DEFAULTS.unitsLabelColor,
    needleColor: FACE_COLOR_DEFAULTS.needleColor,
    pivotColor: FACE_COLOR_DEFAULTS.pivotColor,
    ...over,
  }) as GaugeOptions;

const html = (el: React.ReactElement | null): string => {
  const { container } = render(<>{el}</>);
  return container.innerHTML;
};

describe('resolveFaceColors', () => {
  it('resolves user colors unchanged for none and depth', () => {
    const opts = baseOptions({ needleColor: '#ff0000', tickLabelColor: '#123456' });
    const expected = {
      tickMajorColor: opts.tickMajorColor,
      tickMinorColor: opts.tickMinorColor,
      tickLabelColor: '#123456',
      unitsLabelColor: opts.unitsLabelColor,
      needleColor: '#ff0000',
      pivotColor: opts.pivotColor,
    };
    expect(resolveFaceColors('none', opts)).toEqual(expected);
    expect(resolveFaceColors('depth', opts)).toEqual(expected);
  });

  it('resolves the vu table when every color is at its schema default', () => {
    expect(resolveFaceColors('vu', baseOptions())).toEqual({
      tickMajorColor: '#3a2c14',
      tickMinorColor: '#5c4a26',
      tickLabelColor: '#2f2410',
      unitsLabelColor: '#2f2410',
      needleColor: '#b03a2e',
      pivotColor: '#4a3b28',
    });
  });

  it('resolves the vu-dark table when every color is at its schema default', () => {
    expect(resolveFaceColors('vu-dark', baseOptions())).toEqual({
      tickMajorColor: '#e8d9b0',
      tickMinorColor: '#e8d9b0',
      tickLabelColor: '#f0e6cc',
      unitsLabelColor: '#f0e6cc',
      needleColor: '#ffb54d',
      pivotColor: '#8a6d3b',
    });
  });

  it('lets an explicitly customized color override the vu table', () => {
    const resolved = resolveFaceColors('vu', baseOptions({ tickLabelColor: '#123456' }));
    expect(resolved.tickLabelColor).toBe('#123456');
    expect(resolved.needleColor).toBe('#b03a2e');
  });

  it('treats a color equal to its schema default as unset', () => {
    const opts = baseOptions({ tickLabelColor: FACE_COLOR_DEFAULTS.tickLabelColor });
    expect(resolveFaceColors('vu', opts).tickLabelColor).toBe('#2f2410');
  });

  it('treats a default re-picked in the opposite hex case as unset', () => {
    const opts = baseOptions({ tickMajorColor: '#0099cc' });
    expect(resolveFaceColors('vu', opts).tickMajorColor).toBe('#3a2c14');
  });
});

describe('facePaletteFor', () => {
  it('steps the vu glow down and darkens the bezel on light themes', () => {
    const dark = facePaletteFor('vu', false, EDGE_COLORS);
    const light = facePaletteFor('vu', true, EDGE_COLORS);
    expect(dark.glow).toEqual({ color: '#ffb54d', opacity: 0.5, std: 7 });
    expect(light.glow?.opacity).toBe(0.35);
    expect(dark.bezelStops[2].color).toBe('#241c10');
    expect(light.bezelStops[2].color).toBe(mixHex('#241c10', -0.2));
  });

  it('derives the depth bezel from the configured edge colors', () => {
    const pal = facePaletteFor('depth', false, { outerEdgeColor: '#ff0000', innerColor: '#00ff00' });
    expect(pal.bezelStops[0].color).toBe(mixHex('#ff0000', 0.35));
    expect(pal.bezelStops[1].color).toBe('#ff0000');
  });
});

describe('makeFaceStyleIds', () => {
  it('produces unique url-safe ids per instance', () => {
    const a: FaceStyleIds = makeFaceStyleIds('a');
    const b: FaceStyleIds = makeFaceStyleIds('b');
    const keys = Object.keys(a) as Array<keyof FaceStyleIds>;
    for (const key of keys) {
      expect(a[key]).not.toBe(b[key]);
      expect(a[key]).not.toContain(':');
    }
  });
});

describe('style defs and glass', () => {
  const ids = makeFaceStyleIds('t');

  it('renders no defs for none and a defs block per styled face', () => {
    expect(renderFaceStyleDefs('none', ids, facePaletteFor('none', false, EDGE_COLORS))).toBe(null);
    for (const style of FACE_STYLE_IDS.filter((s) => s !== 'none')) {
      expect(html(renderFaceStyleDefs(style, ids, facePaletteFor(style, false, EDGE_COLORS)))).toContain('<defs');
    }
    // Rendered outside an <svg> root these land in the HTML namespace, which serializes lowercase.
    const vuHtml = html(renderFaceStyleDefs('vu', ids, facePaletteFor('vu', false, EDGE_COLORS)));
    expect(vuHtml).toContain('fedropshadow');
  });

  it('renders the glass highlight only for chrome and vu', () => {
    expect(renderGlassOverlay('chrome', ids, 50, 50, 40)).not.toBe(null);
    expect(renderGlassOverlay('vu', ids, 50, 50, 40)).not.toBe(null);
    expect(renderGlassOverlay('vu-dark', ids, 50, 50, 40)).not.toBe(null);
    expect(renderGlassOverlay('depth', ids, 50, 50, 40)).toBe(null);
    expect(renderGlassOverlay('vintage', ids, 50, 50, 40)).toBe(null);
    expect(renderGlassOverlay('none', ids, 50, 50, 40)).toBe(null);
  });
});

describe('renderGlassVariant', () => {
  const ids = makeFaceStyleIds('p');

  it('renders nothing for off', () => {
    expect(renderGlassVariant('off', ids, 100, 100, 80)).toBeNull();
  });

  it('renders crystal as soft: dome only, no specular streak', () => {
    // Crystal merged into soft before release; saved panels keep the dome, lose the streak.
    const crystal = html(renderGlassVariant('crystal', ids, 100, 100, 80));
    const soft = html(renderGlassVariant('soft', ids, 100, 100, 80));
    expect(crystal).toBe(soft);
    expect(crystal).not.toContain('lineargradient');
  });

  it('renders nothing for a variant outside the shipped set', () => {
    // Persisted panel JSON bypasses the type system, like the faceStyle guard.
    expect(renderGlassVariant('frost' as GlassVariant, ids, 100, 100, 80)).toBeNull();
  });

  it('keeps variant gradient ids disjoint between instances', () => {
    const a = html(renderGlassVariant('soft', makeFaceStyleIds('a'), 0, 0, 80));
    const b = html(renderGlassVariant('soft', makeFaceStyleIds('b'), 0, 0, 80));
    expect(a).not.toContain('b-fs-glass');
    expect(b).not.toContain('a-fs-glass');
  });
});

describe('faceTickWidthMinor', () => {
  it('widens default minor ticks on the vu family and leaves custom widths alone', () => {
    expect(faceTickWidthMinor('vu-dark', 1)).toBe(2);
    expect(faceTickWidthMinor('vu', 1)).toBe(2);
    expect(faceTickWidthMinor('vu-dark', 3)).toBe(3);
    expect(faceTickWidthMinor('none', 1)).toBe(1);
  });
});

describe('FACE_STYLE_IDS', () => {
  it('pins the shipped style set', () => {
    expect(FACE_STYLE_IDS).toEqual(['none', 'depth', 'vintage', 'chrome', 'vu', 'vu-dark']);
  });
});
