import { useTheme } from 'styled-components';
import RaceTrack from '@/components/RaceTrack/RaceTrack';
import { useSettings } from '@/hooks/useSettings';
import type { Settings } from '@/types/settings';
import SceneName from './SceneName';
import ScenePreview from './ScenePreview';
import { HiddenRadio, SceneArea, SceneCard, SceneTrack } from './sceneStyles';

interface SceneProps {
  palette: Settings['palette'];
  label: string;
  startSeconds: number;
}

const Scene = ({ palette, label, startSeconds }: SceneProps) => {
  const { palettes } = useTheme();
  const { settings, changeSetting } = useSettings();
  const active = settings.palette === palette;
  const { sky, signal, track } = palettes[palette];

  return (
    <SceneArea $active={active}>
      <SceneCard data-swing $color={sky} $active={active}>
        <HiddenRadio
          type="radio"
          name="palette"
          value={palette}
          aria-label={label}
          checked={active}
          onChange={() => changeSetting('palette', palette)}
        />
        {active && (
          <SceneTrack>
            <RaceTrack color={track} />
          </SceneTrack>
        )}
        <SceneName text={label} color={signal} />
        <ScenePreview
          {...settings}
          palette={palette}
          startSeconds={startSeconds}
        />
      </SceneCard>
    </SceneArea>
  );
};

export default Scene;
