'use client';

import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { loadSettings, saveSettings } from '@/services/settingsService';
import type { SettingName, Settings } from '@/types/settings';
import { defaultSettings } from '@/utils/settingsOptions';

interface SettingsContextData {
  settings: Settings;
  changeSetting: <Name extends SettingName>(
    name: Name,
    value: Settings[Name],
  ) => void;
}

const SettingsContext = createContext<SettingsContextData>({
  settings: defaultSettings,
  changeSetting: () => undefined,
});

export const SettingsProvider = ({ children }: PropsWithChildren) => {
  const [settings, setSettings] = useState(defaultSettings);

  // O servidor não conhece as escolhas: elas entram depois que a página abre no navegador.
  useEffect(() => setSettings(loadSettings()), []);

  const changeSetting = useCallback<SettingsContextData['changeSetting']>(
    (name, value) =>
      setSettings(current => {
        const next = { ...current, [name]: value };
        saveSettings(next);
        return next;
      }),
    [],
  );

  const value = useMemo(
    () => ({ settings, changeSetting }),
    [settings, changeSetting],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
