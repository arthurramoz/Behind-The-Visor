import { useTheme } from 'styled-components';
import { useSettings } from '@/hooks/useSettings';
import type { SettingName, Settings } from '@/types/settings';
import { settingsOptions } from '@/utils/settingsOptions';
import { Choice, Choices, Group, Swatch } from './styles';

const OptionGroup = ({ name }: { name: SettingName }) => {
  const { palettes } = useTheme();
  const { settings, changeSetting } = useSettings();
  const { label, choices } = settingsOptions[name];

  return (
    <Group data-rise>
      <legend>{label}</legend>
      <Choices>
        {choices.map(choice => (
          <Choice key={choice.value}>
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={settings[name] === choice.value}
              onChange={() => changeSetting(name, choice.value)}
            />
            <span>
              {name === 'palette' && (
                <Swatch
                  $colors={palettes[choice.value as Settings['palette']]}
                />
              )}
              {choice.label}
            </span>
          </Choice>
        ))}
      </Choices>
    </Group>
  );
};

export default OptionGroup;
