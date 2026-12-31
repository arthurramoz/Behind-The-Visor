import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { theme } from '@/styles/theme';
import RevealHero from './RevealHero';

afterEach(() => vi.unstubAllGlobals());

describe('RevealHero', () => {
  it('mostra a primeira foto mesmo se a segunda não carregar', () => {
    vi.spyOn(console, 'error').mockReturnValue(undefined);
    const FailingImage = vi.fn(function FailingImage(this: {
      decode: unknown;
    }) {
      this.decode = vi.fn().mockRejectedValue(new Error('sem imagem'));
    });
    vi.stubGlobal('Image', FailingImage);

    render(
      <ThemeProvider theme={theme}>
        <RevealHero
          title={['Behind', 'the', 'Visor']}
          baseSrc="/a.webp"
          revealSrc="/b.webp"
          alt="Piloto"
        />
      </ThemeProvider>,
    );

    expect(screen.getByAltText('Piloto')).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: 'Behind the Visor' }),
    ).toBeTruthy();
  });
});
