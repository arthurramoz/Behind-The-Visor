import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SettingsProvider } from '@/hooks/useSettings';
import { loadSettings, saveSettings } from '@/services/settingsService';
import { theme } from '@/styles/theme';
import { defaultSettings } from '@/utils/settingsOptions';
import SettingsScreen from './SettingsScreen';

const renderScreen = () =>
  render(
    <ThemeProvider theme={theme}>
      <SettingsProvider>
        <SettingsScreen>
          <p>Página</p>
        </SettingsScreen>
      </SettingsProvider>
    </ThemeProvider>,
  );

const openScreen = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Abrir configurações' }));
  return screen.getByRole('dialog', { name: 'Configurações' });
};

describe('SettingsScreen', () => {
  beforeEach(() => {
    saveSettings(defaultSettings);
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('abre pela engrenagem e leva o foco para o botão de fechar', () => {
    renderScreen();
    expect(screen.queryByRole('dialog')).toBeNull();

    openScreen();

    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Fechar configurações' }),
    );
  });

  it('fecha com Esc e devolve o foco para a engrenagem', async () => {
    renderScreen();

    fireEvent.keyDown(openScreen(), { key: 'Escape' });

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Abrir configurações' }),
    );
  });

  it('volta para o topo depois de fechar com a rolagem embaixo', async () => {
    renderScreen();
    const dialog = openScreen();
    const scrollArea = screen.getByRole('heading', { name: 'Configurações' })
      .parentElement as HTMLElement;
    scrollArea.scrollTop = 200;

    fireEvent.keyDown(dialog, { key: 'Escape' });

    await waitFor(() => expect(scrollArea.scrollTop).toBe(0));
  });

  it('troca o cenário sem perder a mancha e o rastro escolhidos', () => {
    renderScreen();
    openScreen();

    fireEvent.click(screen.getByRole('radio', { name: 'Curto' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Pista' }));

    expect(loadSettings()).toEqual({
      palette: 'runway',
      size: 'medium',
      trail: 'short',
    });
  });

  it('marca e salva a opção escolhida', () => {
    renderScreen();
    openScreen();

    fireEvent.click(screen.getByRole('radio', { name: 'Grande' }));

    expect(
      screen.getByRole<HTMLInputElement>('radio', { name: 'Grande' }).checked,
    ).toBe(true);
    expect(loadSettings().size).toBe('large');
  });

  describe('bola dos cenários', () => {
    const blobOf = (name: string) => {
      const card = screen.getByRole('radio', { name }).closest('label');
      return {
        card: card as HTMLElement,
        place: () => card?.querySelector('circle')?.getAttribute('cx'),
      };
    };

    it('não segue o mouse', () => {
      renderScreen();
      openScreen();
      const { card, place } = blobOf('Céu');
      const before = place();

      fireEvent.pointerMove(card, { clientX: 300, clientY: 200 });

      expect(before).toBeTruthy();
      expect(place()).toBe(before);
    });

    it('anda sozinha', async () => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      renderScreen();
      openScreen();
      const { place } = blobOf('Céu');
      const before = place();

      await waitFor(() => expect(place()).not.toBe(before));
    });
  });
});
