import { describe, expect, it } from 'vitest';
import { localStorageKeys } from '@/utils/localStorageKeys';
import { defaultSettings } from '@/utils/settingsOptions';
import { loadSettings, saveSettings } from './settingsService';

describe('settingsService', () => {
  it('devolve o que a pessoa escolheu antes', () => {
    const chosen = { ...defaultSettings, palette: 'runway', size: 'large' };
    saveSettings(chosen as typeof defaultSettings);

    expect(loadSettings()).toEqual(chosen);
  });

  it('usa o padrão quando nada foi salvo ou o texto está corrompido', () => {
    expect(loadSettings()).toEqual(defaultSettings);

    localStorage.setItem(localStorageKeys.settings, '{quebrado');
    expect(loadSettings()).toEqual(defaultSettings);
  });

  it('ignora só a opção que não existe mais', () => {
    localStorage.setItem(
      localStorageKeys.settings,
      JSON.stringify({ palette: 'antiga', trail: 'short', motion: 'reduced' }),
    );

    expect(loadSettings()).toEqual({ ...defaultSettings, trail: 'short' });
  });

  it('volta ao rastro médio para quem tinha escolhido o longo', () => {
    localStorage.setItem(
      localStorageKeys.settings,
      JSON.stringify({ ...defaultSettings, size: 'large', trail: 'long' }),
    );

    expect(loadSettings()).toEqual({ ...defaultSettings, size: 'large' });
  });
});
