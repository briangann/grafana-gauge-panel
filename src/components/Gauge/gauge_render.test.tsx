import React from 'react';
import { render } from '@testing-library/react';
import { GrafanaTheme2, ThresholdsMode } from '@grafana/data';

jest.mock('d3', () => {
  return {
    arc: () => {
      const arcFn = (params: { innerRadius: number; outerRadius: number; startAngle: number; endAngle: number }) => {
        return `M0,${-params.outerRadius}A${params.outerRadius},${params.outerRadius},0,0,1,0,${params.outerRadius}`;
      };
      return arcFn;
    },
    line: () => {
      return (points: Array<[number, number]>) => {
        if (!points || points.length < 2) {
          return null;
        }
        return `M${points[0][0]},${points[0][1]}L${points[1][0]},${points[1][1]}`;
      };
    },
  };
});

import {
  scaleLabelFontSize,
  renderCircleGroup,
  renderNeedle,
  renderNeedleIndustrial,
  renderNeedleCompass,
  renderCompassRose,
  NEEDLE_CAP_METALS,
  renderTicks,
  renderMajorTickLabels,
  renderTitleLabel,
  renderValueLabel,
  renderThresholdBands,
} from './gauge_render';
import { FaceStyleId } from '../types';

const mockTheme = {
  visualization: {
    getColorByName: (name: string) => name,
  },
} as unknown as GrafanaTheme2;

describe('gauge_render', () => {
  describe('scaleLabelFontSize', () => {
    it('scales font size by radius / basis ratio', () => {
      expect(scaleLabelFontSize(12, 200, 200)).toBe(12);
    });

    it('scales proportionally when radius differs from basis', () => {
      expect(scaleLabelFontSize(12, 100, 200)).toBe(6);
    });

    it('returns 0 when scaled size is less than 4', () => {
      expect(scaleLabelFontSize(3, 100, 200)).toBe(0);
    });

    it('returns exact 4 boundary', () => {
      // 8 * (100/200) = 4, which is not less than 4
      expect(scaleLabelFontSize(8, 100, 200)).toBe(4);
    });
  });

  describe('renderCircleGroup', () => {
    it('renders three circles', () => {
      const result = renderCircleGroup(200, 200, 190, 180, '#fff', '#000', '#333', 5, false, 50, undefined, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const circles = container.querySelectorAll('circle');
      expect(circles).toHaveLength(3);
    });

    it('uses outerEdgeColor for outer circle', () => {
      const result = renderCircleGroup(200, 200, 190, 180, '#fff', 'blue', '#333', 5, false, 50, undefined, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const circles = container.querySelectorAll('circle');
      expect(circles[0].getAttribute('fill')).toBe('blue');
    });

    it('uses innerColor for face circle when threshold state disabled', () => {
      const result = renderCircleGroup(200, 200, 190, 180, 'white', '#000', '#333', 5, false, 50, undefined, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const circles = container.querySelectorAll('circle');
      expect(circles[1].getAttribute('fill')).toBe('white');
    });

    it('uses threshold color for face when showThresholdStateOnBackground is true', () => {
      const thresholds = {
        mode: ThresholdsMode.Absolute,
        steps: [
          { value: -Infinity, color: 'green' },
          { value: 80, color: 'red' },
        ],
      };
      const result = renderCircleGroup(200, 200, 190, 180, 'white', '#000', '#333', 5, true, 50, thresholds, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const circles = container.querySelectorAll('circle');
      expect(circles[1].getAttribute('fill')).toBe('green');
    });

    it('uses pivotColor for center circle', () => {
      const result = renderCircleGroup(200, 200, 190, 180, '#fff', '#000', 'red', 5, false, 50, undefined, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const circles = container.querySelectorAll('circle');
      expect(circles[2].getAttribute('fill')).toBe('red');
    });
  });

  describe('renderNeedle', () => {
    it('renders a needle path when path length is positive', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        -20,
        150,
        'arrow',
        'circle',
        false,
        false,
        'red',
        2,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const path = container.querySelector('path');
      expect(path).not.toBeNull();
      expect(path?.getAttribute('stroke')).toBe('red');
      expect(path?.getAttribute('stroke-width')).toBe('2px');
    });

    it('renders needle group even with zero-length path', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        0,
        0,
        'arrow',
        'circle',
        false,
        false,
        'red',
        2,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const g = container.querySelector('#needle');
      expect(g).not.toBeNull();
    });

    it('sets markerEnd when enabled', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        -20,
        150,
        'arrow',
        'circle',
        true,
        false,
        'red',
        2,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const path = container.querySelector('path');
      expect(path?.getAttribute('marker-end')).toBe('url(#marker_arrow)');
      expect(path?.getAttribute('marker-start')).toBeNull();
    });

    it('sets markerStart when enabled', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        -20,
        150,
        'arrow',
        'circle',
        false,
        true,
        'red',
        2,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const path = container.querySelector('path');
      expect(path?.getAttribute('marker-start')).toBe('url(#marker_circle)');
    });

    it('bakes the initial transform when provided', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        -20,
        150,
        'arrow',
        'circle',
        false,
        false,
        'red',
        2,
        mockTheme,
        'rotate(120,200,200)'
      );
      const { container } = render(<svg>{result}</svg>);
      const path = container.querySelector('#needle path');
      expect(path?.getAttribute('transform')).toBe('rotate(120,200,200)');
    });

    it('omits the transform attribute when no initial transform is provided', () => {
      const result = renderNeedle(
        'test-needle',
        60,
        200,
        200,
        -20,
        150,
        'arrow',
        'circle',
        false,
        false,
        'red',
        2,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const path = container.querySelector('#needle path');
      expect(path?.getAttribute('transform')).toBeNull();
    });
  });

  describe('renderTicks', () => {
    it('renders major and minor tick marks', () => {
      const result = renderTicks(
        ['M0,0L1,1', 'M2,2L3,3', 'M4,4L5,5'],
        ['M10,10L11,11', 'M12,12L13,13'],
        2,
        1,
        'black',
        'gray',
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const majorPaths = container.querySelector('#majorTickMarks')?.querySelectorAll('path');
      const minorPaths = container.querySelector('#minorTickMarks')?.querySelectorAll('path');
      expect(majorPaths).toHaveLength(3);
      expect(minorPaths).toHaveLength(2);
    });

    it('renders empty groups when no paths provided', () => {
      const result = renderTicks([], [], 2, 1, 'black', 'gray', mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const majorPaths = container.querySelector('#majorTickMarks')?.querySelectorAll('path');
      const minorPaths = container.querySelector('#minorTickMarks')?.querySelectorAll('path');
      expect(majorPaths).toHaveLength(0);
      expect(minorPaths).toHaveLength(0);
    });

    it('applies correct stroke colors', () => {
      const result = renderTicks(['M0,0L1,1'], ['M2,2L3,3'], 2, 1, 'blue', 'silver', mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const majorPath = container.querySelector('#majorTickMarks path');
      const minorPath = container.querySelector('#minorTickMarks path');
      expect(majorPath?.getAttribute('stroke')).toBe('blue');
      expect(minorPath?.getAttribute('stroke')).toBe('silver');
    });

    it('applies correct stroke widths', () => {
      const result = renderTicks(['M0,0L1,1'], ['M2,2L3,3'], 3, 1.5, 'black', 'gray', mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const majorPath = container.querySelector('#majorTickMarks path');
      const minorPath = container.querySelector('#minorTickMarks path');
      expect(majorPath?.getAttribute('stroke-width')).toBe('3px');
      expect(minorPath?.getAttribute('stroke-width')).toBe('1.5px');
    });
  });

  describe('renderMajorTickLabels', () => {
    it('renders text elements for each tick angle', () => {
      const result = renderMajorTickLabels(
        [60, 120, 180],
        null,
        ['0', '50', '100'],
        12,
        200,
        200,
        'black',
        'Inter',
        140,
        200,
        200,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const texts = container.querySelectorAll('text');
      expect(texts).toHaveLength(3);
      expect(texts[0].textContent).toBe('0');
      expect(texts[1].textContent).toBe('50');
      expect(texts[2].textContent).toBe('100');
    });

    it('renders empty group when no angles', () => {
      const result = renderMajorTickLabels([], null, [], 12, 200, 200, 'black', 'Inter', 140, 200, 200, mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const texts = container.querySelectorAll('text');
      expect(texts).toHaveLength(0);
    });

    it('applies font properties', () => {
      const result = renderMajorTickLabels(
        [60],
        null,
        ['0'],
        12,
        200,
        200,
        'white',
        'Courier',
        140,
        200,
        200,
        mockTheme
      );
      const { container } = render(<svg>{result}</svg>);
      const text = container.querySelector('text');
      expect(text?.getAttribute('fill')).toBe('white');
      expect(text?.getAttribute('font-family')).toBe('Courier');
    });
  });

  describe('renderTitleLabel', () => {
    it('renders title text when showTitle is true', () => {
      const result = renderTitleLabel(true, 'My Gauge', 'Inter', 16, 250, 140, 200, 'black', mockTheme);
      expect(result).not.toBe(false);
      const { container } = render(<svg>{result as React.ReactElement}</svg>);
      const text = container.querySelector('text');
      expect(text?.textContent).toBe('My Gauge');
    });

    it('returns false when showTitle is false', () => {
      const result = renderTitleLabel(false, 'My Gauge', 'Inter', 16, 250, 140, 200, 'black', mockTheme);
      expect(result).toBe(false);
    });

    it('returns false when displayTitle is empty', () => {
      const result = renderTitleLabel(true, '', 'Inter', 16, 250, 140, 200, 'black', mockTheme);
      expect(result).toBe(false);
    });

    it('applies title color and font', () => {
      const result = renderTitleLabel(true, 'Test', 'Courier', 14, 250, 140, 200, 'green', mockTheme);
      const { container } = render(<svg>{result as React.ReactElement}</svg>);
      const text = container.querySelector('text');
      expect(text?.getAttribute('fill')).toBe('green');
      expect(text?.getAttribute('font-family')).toBe('Courier');
      expect(text?.getAttribute('font-size')).toBe('14');
    });
  });

  describe('renderValueLabel', () => {
    it('renders the formatted value', () => {
      const result = renderValueLabel('42.5', 'Inter', 20, 260, 140, 200, 'black', mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const text = container.querySelector('text');
      expect(text?.textContent).toBe('42.5');
    });

    it('applies value color and font', () => {
      const result = renderValueLabel('100', 'Courier', 18, 260, 140, 200, 'red', mockTheme);
      const { container } = render(<svg>{result}</svg>);
      const text = container.querySelector('text');
      expect(text?.getAttribute('fill')).toBe('red');
      expect(text?.getAttribute('font-family')).toBe('Courier');
      expect(text?.getAttribute('font-size')).toBe('18');
    });
  });

  describe('renderThresholdBands', () => {
    describe('early returns', () => {
      it('returns undefined when showThresholdBandOnGauge is false', () => {
        const result = renderThresholdBands(
          false,
          true,
          true,
          true,
          undefined,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).toBeUndefined();
      });

      it('returns undefined when thresholds are undefined', () => {
        const result = renderThresholdBands(
          true,
          true,
          true,
          true,
          undefined,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).toBeUndefined();
      });

      it('returns undefined when thresholds have no steps', () => {
        const thresholds = { mode: ThresholdsMode.Absolute, steps: [] };
        const result = renderThresholdBands(
          true,
          true,
          true,
          true,
          thresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).toBeUndefined();
      });
    });

    describe('with 2 thresholds (lower + upper only)', () => {
      const twoStepThresholds = {
        mode: ThresholdsMode.Absolute,
        steps: [
          { value: -Infinity, color: 'green' },
          { value: 80, color: 'red' },
        ],
      };

      it('renders lower band when enabled', () => {
        const result = renderThresholdBands(
          true,
          true,
          false,
          false,
          twoStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        expect(paths.length).toBe(1);
      });

      it('renders upper band when enabled', () => {
        const result = renderThresholdBands(
          true,
          false,
          false,
          true,
          twoStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        expect(paths.length).toBe(1);
      });

      it('handles -Infinity as lower bound by replacing with minValue', () => {
        const result = renderThresholdBands(
          true,
          true,
          false,
          false,
          twoStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
      });
    });

    describe('with 3+ thresholds (lower + middle + upper)', () => {
      const threeStepThresholds = {
        mode: ThresholdsMode.Absolute,
        steps: [
          { value: -Infinity, color: 'green' },
          { value: 50, color: 'yellow' },
          { value: 80, color: 'red' },
        ],
      };

      const fourStepThresholds = {
        mode: ThresholdsMode.Absolute,
        steps: [
          { value: -Infinity, color: 'green' },
          { value: 30, color: 'blue' },
          { value: 60, color: 'yellow' },
          { value: 80, color: 'red' },
        ],
      };

      it('renders all three band types when all enabled', () => {
        const result = renderThresholdBands(
          true,
          true,
          true,
          true,
          threeStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        // lower + 1 middle + upper = 3
        expect(paths.length).toBe(3);
      });

      it('renders only middle bands when lower and upper disabled', () => {
        const result = renderThresholdBands(
          true,
          false,
          true,
          false,
          threeStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        // 1 middle band only
        expect(paths.length).toBe(1);
      });

      it('renders correct count of middle bands for 4-step thresholds', () => {
        const result = renderThresholdBands(
          true,
          false,
          true,
          false,
          fourStepThresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        // 4 steps: lower(0) + middle(1,2) + upper(3) -> 2 middle bands
        expect(paths.length).toBe(2);
      });
    });

    describe('with Infinity threshold value', () => {
      it('replaces Infinity with maxValue for upper bound calculation', () => {
        const thresholds = {
          mode: ThresholdsMode.Absolute,
          steps: [
            { value: -Infinity, color: 'green' },
            { value: Infinity, color: 'red' },
          ],
        };
        const result = renderThresholdBands(
          true,
          true,
          false,
          false,
          thresholds,
          0,
          100,
          60,
          300,
          200,
          200,
          200,
          mockTheme
        );
        expect(result).not.toBeUndefined();
        const { container } = render(<svg>{result}</svg>);
        const paths = container.querySelectorAll('path');
        expect(paths.length).toBe(1);
      });
    });
  });

  describe('renderNeedleIndustrial', () => {
    const industrial = (needleWidth = 5, faceStyle: FaceStyleId = 'vu-dark') =>
      render(
        <svg>
          {renderNeedleIndustrial(
            'test-needle',
            faceStyle,
            60,
            200,
            200,
            160,
            130,
            'red',
            needleWidth,
            'rotate(60,200,200)'
          )}
        </svg>
      );

    it('renders a filled blade path carrying the needle id and no markers', () => {
      const { container } = industrial();
      const path = container.querySelector('path');
      expect(path?.getAttribute('id')).toBe('test-needle');
      expect(path?.getAttribute('fill')).toBe('red');
      expect(path?.getAttribute('stroke')).toBe('none');
      expect(container.innerHTML).not.toContain('marker');
    });

    it('renders the metal cap gradient and dark center jewel', () => {
      const { container } = industrial();
      expect(container.querySelector('radialGradient')).not.toBeNull();
      const circles = container.querySelectorAll('circle');
      expect(circles[0].getAttribute('r')).toBe('8');
      expect(circles[1].getAttribute('r')).toBe('2.4');
      expect(circles[1].getAttribute('fill')).toBe('#242424');
    });

    it('uses brass metal on warm faces and steel on cool faces', () => {
      const warm = industrial(5, 'vu-dark');
      const cool = industrial(5, 'chrome');
      const firstStop = (c: HTMLElement) => c.querySelector('radialGradient stop')?.getAttribute('stop-color');
      expect(firstStop(warm.container)).toBe('#f4d99a');
      expect(firstStop(cool.container)).toBe('#f2f2f2');
      expect(NEEDLE_CAP_METALS.none[0]).toBe('#f2f2f2');
    });

    it('shapes the hub width from needleWidth', () => {
      const thin = industrial(2);
      const wide = industrial(10);
      expect(thin.container.querySelector('path')?.getAttribute('d')).not.toBe(
        wide.container.querySelector('path')?.getAttribute('d')
      );
    });

    it('keeps a valid hub at the minimum needle width', () => {
      const { container } = industrial(1);
      const d = container.querySelector('path')?.getAttribute('d') ?? '';
      expect(d.length).toBeGreaterThan(0);
      expect(d).not.toContain('NaN');
    });
  });

  describe('renderNeedleCompass', () => {
    const compass = (needleWidth: number) =>
      render(<svg>{renderNeedleCompass('needle', 'none', 0, 157, 157, 100, '#cf3428', '#123456', needleWidth)}</svg>);

    it('fills the north kite with needleColor and the south kite with southColor', () => {
      const { container } = compass(10);
      const fills = [...container.querySelectorAll('#needleCompass #needle path')].map((p) =>
        p.getAttribute('fill')
      );
      expect(fills).toEqual(['#cf3428', '#123456']);
    });

    it('wraps both kites in a group carrying needleId', () => {
      const { container } = compass(10);
      const rotating = container.querySelector('#needleCompass #needle');
      expect(rotating).not.toBeNull();
      expect(rotating?.querySelectorAll('path')).toHaveLength(2);
    });

    it('builds the dome gradient from the face metal stops', () => {
      const { container } = compass(10);
      const gradient = container.querySelector('#needle-dome');
      const stops = [...(gradient?.querySelectorAll('stop') ?? [])].map((s) => s.getAttribute('stop-color'));
      expect(stops).toEqual([NEEDLE_CAP_METALS.none[0], NEEDLE_CAP_METALS.none[1], NEEDLE_CAP_METALS.none[2]]);
      expect(container.querySelector('#needleCompass circle')?.getAttribute('r')).toBe('4.5');
    });

    it('keeps kite geometry finite at needleWidth 0', () => {
      const { container } = compass(0);
      const ds = [...container.querySelectorAll('#needleCompass path')].map((p) => p.getAttribute('d') ?? '');
      expect(ds.length).toBeGreaterThan(0);
      for (const d of ds) {
        expect(d).not.toContain('NaN');
      }
    });

    it('renders no marker shapes', () => {
      const { container } = compass(10);
      expect(container.querySelectorAll('#needleCompass path')).toHaveLength(2);
      expect(container.querySelectorAll('#needleCompass circle')).toHaveLength(1);
    });
  });

  describe('renderCompassRose', () => {
    const rose = (variant: Parameters<typeof renderCompassRose>[5], finish: Parameters<typeof renderCompassRose>[6]) =>
      render(<svg>{renderCompassRose(157, 157, 100, '#3274d9', '#111111', variant, finish)}</svg>);

    it('renders one star path for the solid finish', () => {
      const { container } = rose('star', 'solid');
      expect(container.querySelectorAll('#compassRose path')).toHaveLength(1);
    });

    it('renders sixteen half-point paths for the two-tone finish', () => {
      const { container } = rose('star', 'twotone');
      expect(container.querySelectorAll('#compassRose path')).toHaveLength(16);
    });

    it('renders N E S W letters for the cardinal variant', () => {
      const { container } = rose('cardinal', 'solid');
      expect([...container.querySelectorAll('#compassRose text')].map((t) => t.textContent)).toEqual([
        'N',
        'E',
        'S',
        'W',
      ]);
    });

    it('renders eight letters including NE SE SW NW for intercardinal', () => {
      const { container } = rose('intercardinal', 'solid');
      const letters = [...container.querySelectorAll('#compassRose text')].map((t) => t.textContent);
      expect(letters).toHaveLength(8);
      for (const wanted of ['NE', 'SE', 'SW', 'NW']) {
        expect(letters).toContain(wanted);
      }
    });

    it('renders no letters for the star variant', () => {
      const { container } = rose('star', 'solid');
      expect(container.querySelectorAll('#compassRose text')).toHaveLength(0);
    });
  });
});
