import type { SettingName, Settings } from '@/types/settings';
import { localStorageKeys } from '@/utils/localStorageKeys';
import { defaultSettings, settingsOptions } from '@/utils/settingsOptions';

const names = Object.keys(settingsOptions) as SettingName[];

const isValid = (name: SettingName, value: unknown) =>
  settingsOptions[name].choices.some(choice => choice.value === value);

const readSaved = (): Partial<Record<SettingName, unknown>> => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(localStorageKeys.settings) ?? '{}',
    );
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
};

/** Sem escolha salva, as animações seguem a preferência do sistema da pessoa. */
export const loadSettings = (): Settings => {
  const saved = readSaved();
  const prefersReduced = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const initial: Settings = {
    ...defaultSettings,
    motion: prefersReduced ? 'reduced' : 'full',
  };
  const valid = names.filter(name => isValid(name, saved[name]));

  return {
    ...initial,
    ...Object.fromEntries(valid.map(name => [name, saved[name]])),
  };
};

export const saveSettings = (settings: Settings) => {
  try {
    localStorage.setItem(localStorageKeys.settings, JSON.stringify(settings));
  } catch {
    // Navegador sem espaço ou em modo restrito: a escolha vale só até fechar a página.
  }
};
