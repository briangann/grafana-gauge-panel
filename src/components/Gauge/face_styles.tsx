import React from 'react';

import {
  FACE_COLOR_DEFAULTS,
  FaceStyleId,
  GaugeOptions,
  GlassVariant,
  TICK_WIDTH_MINOR_DEFAULT,
} from '../types';

export interface FaceStyleIds {
  bezel: string;
  face: string;
  vignette: string;
  glass: string;
  shadow: string;
}

export interface FaceStop {
  offset: string;
  color: string;
}

export interface FacePalette {
  bezelStops: FaceStop[];
  faceStops: FaceStop[];
  vignetteStops?: FaceStop[];
  glassStops?: FaceStop[];
  glow?: { color: string; opacity: number; std: number };
  dropShadow?: { dx: number; dy: number; std: number; color: string; opacity: number };
}

export interface ResolvedFaceColors {
  tickMajorColor: string;
  tickMinorColor: string;
  tickLabelColor: string;
  unitsLabelColor: string;
  needleColor: string;
  pivotColor: string;
}

export const makeFaceStyleIds = (prefix: string): FaceStyleIds => {
  // React useId contains colons, which are unsafe inside url(#...) references.
  const p = prefix.replace(/:/g, '-');
  return {
    bezel: `${p}-fs-bezel`,
    face: `${p}-fs-face`,
    vignette: `${p}-fs-vignette`,
    glass: `${p}-fs-glass`,
    shadow: `${p}-fs-shadow`,
  };
};

const hexChannel = (hex: string, start: number): number => parseInt(hex.slice(start, start + 2), 16);

export const mixHex = (hex: string, k: number): string => {
  const target = k > 0 ? 255 : 0;
  const fraction = Math.abs(k);
  const channels = [1, 3, 5].map((start) => {
    const c = hexChannel(hex, start);
    return Math.round(c + (target - c) * fraction);
  });
  return `#${channels.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
};

const EMPTY_PALETTE: FacePalette = { bezelStops: [], faceStops: [] };

const depthPalette = (edge: { outerEdgeColor: string; innerColor: string }): FacePalette => ({
  bezelStops: [
    { offset: '0%', color: mixHex(edge.outerEdgeColor, 0.35) },
    { offset: '45%', color: edge.outerEdgeColor },
    { offset: '100%', color: mixHex(edge.outerEdgeColor, -0.45) },
  ],
  faceStops: [
    { offset: '0%', color: mixHex(edge.innerColor, 0.35) },
    { offset: '100%', color: mixHex(edge.innerColor, -0.2) },
  ],
  dropShadow: { dx: 0, dy: 3, std: 4, color: '#000000', opacity: 0.35 },
});

const VINTAGE_PALETTE: FacePalette = {
  bezelStops: [
    { offset: '0%', color: '#c9a86a' },
    { offset: '35%', color: '#8a6d3b' },
    { offset: '70%', color: '#b08d57' },
    { offset: '100%', color: '#6e5527' },
  ],
  faceStops: [
    { offset: '0%', color: '#f7efdc' },
    { offset: '78%', color: '#f0e4ca' },
    { offset: '100%', color: '#e0d0ab' },
  ],
  vignetteStops: [
    { offset: '68%', color: 'rgba(80,55,25,0)' },
    { offset: '100%', color: 'rgba(80,55,25,0.3)' },
  ],
  dropShadow: { dx: 0, dy: 2, std: 3, color: '#3d2e1e', opacity: 0.4 },
};

const CHROME_PALETTE: FacePalette = {
  bezelStops: [
    { offset: '0%', color: '#f2f4f6' },
    { offset: '28%', color: '#9aa0a6' },
    { offset: '50%', color: '#ffffff' },
    { offset: '72%', color: '#6b7075' },
    { offset: '100%', color: '#d7dbdf' },
  ],
  faceStops: [
    { offset: '0%', color: '#22262c' },
    { offset: '100%', color: '#0b0d10' },
  ],
  glassStops: [
    { offset: '0%', color: 'rgba(255,255,255,0.3)' },
    { offset: '55%', color: 'rgba(255,255,255,0.05)' },
    { offset: '100%', color: 'rgba(255,255,255,0)' },
  ],
  dropShadow: { dx: 0, dy: 4, std: 5, color: '#000000', opacity: 0.55 },
};

const vuPalette = (isLight: boolean): FacePalette => ({
  bezelStops: [
    { offset: '0%', color: '#5c4a2e' },
    { offset: '50%', color: '#3a2f1d' },
    { offset: '100%', color: isLight ? mixHex('#241c10', -0.2) : '#241c10' },
  ],
  faceStops: [
    { offset: '0%', color: '#f9edc9' },
    { offset: '70%', color: '#ecd9a4' },
    { offset: '100%', color: '#d9bd7e' },
  ],
  vignetteStops: [
    { offset: '65%', color: 'rgba(90,60,20,0)' },
    { offset: '100%', color: 'rgba(90,60,20,0.22)' },
  ],
  glassStops: [
    { offset: '0%', color: 'rgba(255,255,255,0.16)' },
    { offset: '60%', color: 'rgba(255,255,255,0)' },
  ],
  glow: { color: '#ffb54d', opacity: isLight ? 0.35 : 0.5, std: 7 },
});

const VU_DARK_PALETTE: FacePalette = {
  bezelStops: [
    { offset: '0%', color: '#6e5527' },
    { offset: '50%', color: '#4a3a1e' },
    { offset: '100%', color: '#2a2010' },
  ],
  faceStops: [
    { offset: '0%', color: '#322a1c' },
    { offset: '70%', color: '#241e12' },
    { offset: '100%', color: '#171208' },
  ],
  vignetteStops: [
    { offset: '65%', color: 'rgba(0,0,0,0)' },
    { offset: '100%', color: 'rgba(0,0,0,0.45)' },
  ],
  glassStops: [
    { offset: '0%', color: 'rgba(255,255,255,0.16)' },
    { offset: '60%', color: 'rgba(255,255,255,0)' },
  ],
  glow: { color: '#ffb54d', opacity: 0.55, std: 8 },
};

export const facePaletteFor = (
  style: FaceStyleId,
  isLight: boolean,
  edgeColors: { outerEdgeColor: string; innerColor: string }
): FacePalette => {
  switch (style) {
    case 'depth':
      return depthPalette(edgeColors);
    case 'vintage':
      return VINTAGE_PALETTE;
    case 'chrome':
      return CHROME_PALETTE;
    case 'vu':
      return vuPalette(isLight);
    case 'vu-dark':
      return VU_DARK_PALETTE;
    default:
      return EMPTY_PALETTE;
  }
};

const STYLE_COLORS: Record<'vintage' | 'chrome' | 'vu' | 'vu-dark', ResolvedFaceColors> = {
  vintage: {
    tickMajorColor: '#3d2e1e',
    tickMinorColor: '#5a4632',
    tickLabelColor: '#4a3828',
    unitsLabelColor: '#4a3828',
    needleColor: '#8a2f1e',
    pivotColor: '#6e5527',
  },
  chrome: {
    tickMajorColor: '#7fd4ff',
    tickMinorColor: '#556070',
    tickLabelColor: '#c9d1d9',
    unitsLabelColor: '#e6edf3',
    needleColor: '#ff5544',
    pivotColor: '#8b949e',
  },
  vu: {
    tickMajorColor: '#3a2c14',
    tickMinorColor: '#5c4a26',
    tickLabelColor: '#2f2410',
    unitsLabelColor: '#2f2410',
    needleColor: '#b03a2e',
    pivotColor: '#4a3b28',
  },
  'vu-dark': {
    tickMajorColor: '#e8d9b0',
    tickMinorColor: '#e8d9b0',
    tickLabelColor: '#f0e6cc',
    unitsLabelColor: '#f0e6cc',
    needleColor: '#ffb54d',
    pivotColor: '#8a6d3b',
  },
};

const COLOR_KEYS = [
  'tickMajorColor',
  'tickMinorColor',
  'tickLabelColor',
  'unitsLabelColor',
  'needleColor',
  'pivotColor',
] as const;

export const resolveFaceColors = (style: FaceStyleId, options: GaugeOptions): ResolvedFaceColors => {
  if (style === 'none' || style === 'depth') {
    return {
      tickMajorColor: options.tickMajorColor,
      tickMinorColor: options.tickMinorColor,
      tickLabelColor: options.tickLabelColor,
      unitsLabelColor: options.unitsLabelColor,
      needleColor: options.needleColor,
      pivotColor: options.pivotColor,
    };
  }
  const table = STYLE_COLORS[style];
  // Case-insensitive: Grafana's color picker emits lowercase hex while some schema
  // defaults carry legacy uppercase, so re-picking a default swatch must stay "unset".
  const pick = (key: (typeof COLOR_KEYS)[number]): string =>
    options[key].toLowerCase() === FACE_COLOR_DEFAULTS[key].toLowerCase() ? table[key] : options[key];
  return {
    tickMajorColor: pick('tickMajorColor'),
    tickMinorColor: pick('tickMinorColor'),
    tickLabelColor: pick('tickLabelColor'),
    unitsLabelColor: pick('unitsLabelColor'),
    needleColor: pick('needleColor'),
    pivotColor: pick('pivotColor'),
  };
};

// The vu family prints pale ticks over saturated threshold bands, where a
// default-width 1px minor tick disappears; the style widens it unless the
// user customized the width.
export const faceTickWidthMinor = (style: FaceStyleId, width: number): number =>
  (style === 'vu' || style === 'vu-dark') && width === TICK_WIDTH_MINOR_DEFAULT ? 2 : width;

const renderStops = (stops: FaceStop[]) =>
  stops.map((s) => <stop key={s.offset} offset={s.offset} stopColor={s.color} />);

export const renderFaceStyleDefs = (
  style: FaceStyleId,
  ids: FaceStyleIds,
  palette: FacePalette
): React.ReactElement | null => {
  if (style === 'none') {
    return null;
  }
  const shadow = palette.glow
    ? {
        dx: '0',
        dy: '0',
        std: palette.glow.std,
        color: palette.glow.color,
        opacity: palette.glow.opacity,
      }
    : palette.dropShadow
    ? {
        dx: palette.dropShadow.dx,
        dy: palette.dropShadow.dy,
        std: palette.dropShadow.std,
        color: palette.dropShadow.color,
        opacity: palette.dropShadow.opacity,
      }
    : null;
  return (
    <defs>
      <linearGradient id={ids.bezel} x1="0%" y1="0%" x2="100%" y2="100%">
        {renderStops(palette.bezelStops)}
      </linearGradient>
      <radialGradient id={ids.face} cx="50%" cy="42%" r="72%">
        {renderStops(palette.faceStops)}
      </radialGradient>
      {palette.vignetteStops && (
        <radialGradient id={ids.vignette} cx="50%" cy="50%" r="50%">
          {renderStops(palette.vignetteStops)}
        </radialGradient>
      )}
      {palette.glassStops && (
        <linearGradient id={ids.glass} x1="0%" y1="0%" x2="0%" y2="100%">
          {renderStops(palette.glassStops)}
        </linearGradient>
      )}
      {shadow && (
        <filter id={ids.shadow} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow
            dx={shadow.dx}
            dy={shadow.dy}
            stdDeviation={shadow.std}
            floodColor={shadow.color}
            floodOpacity={shadow.opacity}
          />
        </filter>
      )}
    </defs>
  );
};

export const renderStyledCircleGroup = (
  ids: FaceStyleIds,
  originX: number,
  originY: number,
  outerEdgeRadius: number,
  innerEdgeRadius: number,
  pivotRadius: number,
  palette: FacePalette,
  colors: ResolvedFaceColors
): React.ReactElement => (
  <g id="circles">
    <circle
      cx={originX}
      cy={originY}
      r={outerEdgeRadius}
      fill={`url(#${ids.bezel})`}
      stroke="none"
      filter={`url(#${ids.shadow})`}
    />
    <circle cx={originX} cy={originY} r={innerEdgeRadius} fill={`url(#${ids.face})`} stroke="none" />
    {palette.vignetteStops && (
      <circle cx={originX} cy={originY} r={innerEdgeRadius} fill={`url(#${ids.vignette})`} stroke="none" />
    )}
    <circle cx={originX} cy={originY} r={pivotRadius} fill={colors.pivotColor} stroke="none" />
  </g>
);

export const renderGlassVariant = (
  variant: GlassVariant,
  ids: FaceStyleIds,
  originX: number,
  originY: number,
  innerEdgeRadius: number
): React.ReactElement | null => {
  if (variant === 'off') {
    return null;
  }
  const r = innerEdgeRadius;
  if (variant === 'soft' || variant === 'crystal') {
    return (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={`${ids.glass}-exp`} cx="50%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          {variant === 'crystal' && (
            <linearGradient id={`${ids.glass}-streak`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          )}
        </defs>
        <ellipse
          cx={originX}
          cy={originY - r * 0.38}
          rx={r * 0.84}
          ry={r * 0.52}
          fill={`url(#${ids.glass}-exp)`}
        />
        {variant === 'crystal' && (
          <ellipse
            cx={originX - r * 0.25}
            cy={originY - r * 0.3}
            rx={r * 0.75}
            ry={r * 0.16}
            transform={`rotate(-24 ${originX - r * 0.25} ${originY - r * 0.3})`}
            fill={`url(#${ids.glass}-streak)`}
          />
        )}
      </g>
    );
  }
  if (variant === 'rim') {
    return (
      <circle
        cx={originX}
        cy={originY}
        r={r * 0.96}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="2"
        pointerEvents="none"
      />
    );
  }
  if (variant !== 'smoked') {
    // Persisted panel JSON is not type-constrained; anything outside the shipped
    // set falls back to off instead of borrowing a look.
    return null;
  }
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`${ids.glass}-smoke`} cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </radialGradient>
      </defs>
      <circle cx={originX} cy={originY} r={r} fill={`url(#${ids.glass}-smoke)`} />
    </g>
  );
};

export const renderGlassOverlay = (
  style: FaceStyleId,
  ids: FaceStyleIds,
  originX: number,
  originY: number,
  innerEdgeRadius: number
): React.ReactElement | null => {
  if (style !== 'chrome' && style !== 'vu' && style !== 'vu-dark') {
    return null;
  }
  return (
    <ellipse
      cx={originX}
      cy={originY - innerEdgeRadius * 0.38}
      rx={innerEdgeRadius * 0.84}
      ry={innerEdgeRadius * 0.52}
      fill={`url(#${ids.glass})`}
      pointerEvents="none"
    />
  );
};
