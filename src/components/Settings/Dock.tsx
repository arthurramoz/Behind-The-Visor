import { useTheme } from 'styled-components';
import { useSettings } from '@/hooks/useSettings';
import type { Settings } from '@/types/settings';
import { settingsOptions } from '@/utils/settingsOptions';
import {
  Blob,
  DockBar,
  DockRail,
  Group,
  Legend,
  Shape,
  Shapes,
} from './dockStyles';
import TrailShape from './TrailShape';

const groups = ['size', 'trail'] as const;
const paletteNames = settingsOptions.palette.choices.map(({ value }) => value);

const Dock = () => {
  const { palettes } = useTheme();
  const { settings, changeSetting } = useSettings();
  const position = paletteNames.indexOf(settings.palette);

  return (
    <DockRail $position={position}>
      <DockBar data-pop $color={palettes[settings.palette].chosen}>
        {groups.map(name => (
          <Group key={name}>
            <Legend>{settingsOptions[name].label}</Legend>
            <Shapes>
              {settingsOptions[name].choices.map(({ value, label }) => (
                <Shape key={value} title={label}>
                  <input
                    type="radio"
                    name={name}
                    value={value}
                    aria-label={label}
                    checked={settings[name] === value}
                    onChange={() => changeSetting(name, value)}
                  />
                  {name === 'size' ? (
                    <Blob $size={value as Settings['size']} />
                  ) : (
                    <TrailShape trail={value as Settings['trail']} />
                  )}
                </Shape>
              ))}
            </Shapes>
          </Group>
        ))}
      </DockBar>
    </DockRail>
  );
};

export default Dock;
