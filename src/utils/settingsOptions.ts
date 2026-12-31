import type { SettingName, Settings } from '@/types/settings';

export const defaultSettings: Settings = {
  palette: 'sky',
  size: 'medium',
  trail: 'medium',
  motion: 'full',
};

type Options = {
  [Name in SettingName]: {
    label: string;
    choices: { value: Settings[Name]; label: string }[];
  };
};

/** Textos e ordem da tela de configurações. */
export const settingsOptions: Options = {
  palette: {
    label: 'Cores',
    choices: [
      { value: 'sky', label: 'Céu' },
      { value: 'sunset', label: 'Entardecer' },
      { value: 'runway', label: 'Pista' },
    ],
  },
  size: {
    label: 'Tamanho da mancha',
    choices: [
      { value: 'small', label: 'Pequena' },
      { value: 'medium', label: 'Média' },
      { value: 'large', label: 'Grande' },
    ],
  },
  trail: {
    label: 'Rastro',
    choices: [
      { value: 'short', label: 'Curto' },
      { value: 'medium', label: 'Médio' },
      { value: 'long', label: 'Longo' },
    ],
  },
  motion: {
    label: 'Animações',
    choices: [
      { value: 'full', label: 'Ligadas' },
      { value: 'reduced', label: 'Reduzidas' },
    ],
  },
};
