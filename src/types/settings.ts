import type { theme } from '@/styles/theme';

export interface Settings {
  palette: keyof typeof theme.palettes;
  size: 'small' | 'medium' | 'large';
  trail: 'short' | 'medium' | 'long';
  motion: 'full' | 'reduced';
}

export type SettingName = keyof Settings;
