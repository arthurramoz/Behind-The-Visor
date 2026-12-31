import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { beforeEach, describe, expect, it } from 'vitest';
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
  beforeEach(() => saveSettings({ ...defaultSettings, motion: 'reduced' }));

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

  it('marca e salva a opção escolhida', () => {
    renderScreen();
    openScreen();

    fireEvent.click(screen.getByRole('radio', { name: 'Grande' }));

    expect(
      screen.getByRole<HTMLInputElement>('radio', { name: 'Grande' }).checked,
    ).toBe(true);
    expect(loadSettings().size).toBe('large');
  });
});
