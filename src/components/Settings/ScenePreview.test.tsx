import { render } from '@testing-library/react';
import gsap from 'gsap';
import { ThemeProvider } from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { revealConfig } from '@/components/RevealHero/config';
import { theme } from '@/styles/theme';
import type { Settings } from '@/types/settings';
import ScenePreview from './ScenePreview';
import { PHOTO } from './wander';

type Choice = Pick<Settings, 'size' | 'trail'>;

const running = new Set<gsap.TickerCallback>();

const preview = (choice: Choice) => (
  <ThemeProvider theme={theme}>
    <ScenePreview palette="sky" startSeconds={0} {...choice} />
  </ThemeProvider>
);

const advance = (milliseconds: number) =>
  running.forEach(move => move(0, milliseconds, 0, 0));

const headOf = (container: HTMLElement) => {
  const read = (name: string) =>
    Number(container.querySelector('circle')?.getAttribute(name));
  return { x: read('cx'), y: read('cy'), r: read('r') };
};

const settle = () => {
  for (let i = 0; i < 100; i += 1) advance(50);
};

describe('ScenePreview', () => {
  beforeEach(() => {
    running.clear();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    vi.spyOn(gsap.ticker, 'add').mockImplementation(callback => {
      running.add(callback);
      return callback;
    });
    vi.spyOn(gsap.ticker, 'remove').mockImplementation(callback => {
      running.delete(callback);
    });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('anda na mesma velocidade depois de trocar as opções', () => {
    const { container, rerender } = render(
      preview({ size: 'medium', trail: 'medium' }),
    );
    const step = () => {
      const before = headOf(container);
      advance(50);
      const after = headOf(container);
      return Math.hypot(after.x - before.x, after.y - before.y);
    };
    const usual = step();

    rerender(preview({ size: 'large', trail: 'medium' }));
    rerender(preview({ size: 'large', trail: 'short' }));
    rerender(preview({ size: 'small', trail: 'short' }));

    expect(step()).toBeCloseTo(usual, 0);
  });

  it('mostra o tamanho escolhido por último', () => {
    const { container, rerender } = render(
      preview({ size: 'medium', trail: 'medium' }),
    );

    (['large', 'small', 'large'] as const).forEach(size => {
      rerender(preview({ size, trail: 'medium' }));
      settle();

      expect(headOf(container).r).toBeCloseTo(
        revealConfig.radius[size] * PHOTO.height,
        0,
      );
    });
  });
});
