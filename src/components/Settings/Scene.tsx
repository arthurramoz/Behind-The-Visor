import { PointerEvent, useState } from 'react';
import { useTheme } from 'styled-components';
import RaceTrack from '@/components/RaceTrack/RaceTrack';
import { useSettings } from '@/hooks/useSettings';
import type { Settings } from '@/types/settings';
import SceneName from './SceneName';
import ScenePreview, { Point } from './ScenePreview';
import { HiddenRadio, SceneArea, SceneCard, SceneTrack } from './sceneStyles';

const RESTING_HEAD: Point = { x: 97, y: 35 };

interface SceneProps {
  palette: Settings['palette'];
  label: string;
}

const pointOnPhoto = (event: PointerEvent<HTMLElement>) => {
  const figure = event.currentTarget.querySelector('[data-figure]');
  const box = figure?.getBoundingClientRect();
  if (!box?.width) return RESTING_HEAD;
  return {
    x: ((event.clientX - box.left) / box.width) * 160,
    y: ((event.clientY - box.top) / box.height) * 90,
  };
};

const Scene = ({ palette, label }: SceneProps) => {
  const { palettes } = useTheme();
  const { settings, changeSetting } = useSettings();
  const [head, setHead] = useState(RESTING_HEAD);
  const active = settings.palette === palette;
  const { sky, signal, track } = palettes[palette];

  return (
    <SceneArea $active={active}>
      <SceneCard
        data-swing
        $color={sky}
        $active={active}
        onPointerMove={event => setHead(pointOnPhoto(event))}
        onPointerLeave={() => setHead(RESTING_HEAD)}
      >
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
        <ScenePreview {...settings} palette={palette} head={head} />
      </SceneCard>
    </SceneArea>
  );
};

export default Scene;
