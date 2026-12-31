import { useTheme } from 'styled-components';
import FluidButton from '@/components/FluidButton/FluidButton';
import { useSettings } from '@/hooks/useSettings';
import type { SettingName, Settings } from '@/types/settings';
import { settingsOptions } from '@/utils/settingsOptions';
import { CheckGlyph, EyeGlyph, SizeGlyph, TrailGlyph } from './glyphs';
import { Choice, Choices, Group, Legend } from './styles';

const choiceGlyph = (name: SettingName, value: string) => {
  if (name === 'size') return <SizeGlyph size={value as Settings['size']} />;
  if (name === 'trail') {
    return <TrailGlyph trail={value as Settings['trail']} />;
  }
  return <EyeGlyph />;
};

const OptionGroup = ({ name }: { name: SettingName }) => {
  const { colors, palettes } = useTheme();
  const { settings, changeSetting } = useSettings();
  const { label, choices } = settingsOptions[name];
  const current = palettes[settings.palette];

  const buttonColors = (value: string) => {
    const palette =
      name === 'palette' ? palettes[value as Settings['palette']] : current;
    const fill = { fill: palette.signal, fillInk: palette.ink };
    return name === 'palette'
      ? {
          ...fill,
          base: palette.sky,
          ink: colors.navy,
          edge: palette.sky,
          glyph: palette.signal,
        }
      : {
          ...fill,
          base: colors.navyDeep,
          ink: colors.white,
          edge: palette.sky,
          glyph: palette.sky,
        };
  };

  return (
    <Group>
      <Legend data-pop $color={current.sky}>
        {label}
      </Legend>
      <Choices>
        {choices.map(choice => (
          <Choice key={choice.value} data-pop>
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={settings[name] === choice.value}
              onChange={() => changeSetting(name, choice.value)}
            />
            <FluidButton
              filled={settings[name] === choice.value}
              colors={buttonColors(choice.value)}
              filledGlyph={<CheckGlyph />}
              glyph={choiceGlyph(name, choice.value)}
            >
              {choice.label}
            </FluidButton>
          </Choice>
        ))}
      </Choices>
    </Group>
  );
};

export default OptionGroup;
