import { raceConfig } from './config';

interface Size {
  width: number;
  height: number;
}

export interface Segment {
  at: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

interface Track extends Size {
  lapLength: number;
  outline: number[][][];
}

export const fitTrack = (track: Size, screen: Size) => {
  const { margin, maxStretch } = raceConfig;
  const upright = screen.height > screen.width;
  const width = upright ? track.height : track.width;
  const height = upright ? track.width : track.height;
  const freeWidth = screen.width * (1 - margin.x * 2);
  const freeHeight = screen.height * (1 - margin.top - margin.bottom);
  const fitX = freeWidth / width;
  const fitY = freeHeight / height;
  const scaleX = Math.min(fitX, fitY * maxStretch);
  const scaleY = Math.min(fitY, fitX * maxStretch);
  const left = (screen.width - width * scaleX) / 2;
  const top = screen.height * margin.top + (freeHeight - height * scaleY) / 2;

  return (x: number, y: number) =>
    upright
      ? { x: left + (track.height - y) * scaleX, y: top + x * scaleY }
      : { x: left + x * scaleX, y: top + y * scaleY };
};

export const trackLineWidth = ({ width, height }: Size) => {
  const { smallest, scale } = raceConfig.lineWidth;
  return Math.max(smallest, Math.min(width, height) * scale);
};

export const buildSegments = (track: Track, screen: Size): Segment[] => {
  const place = fitTrack(track, screen);

  return track.outline
    .flatMap(points =>
      points.slice(1).map(([x, y, meters], i) => {
        const from = place(points[i][0], points[i][1]);
        const to = place(x, y);
        return {
          at: Math.max(meters, points[i][2]) / track.lapLength,
          fromX: from.x,
          fromY: from.y,
          toX: to.x,
          toY: to.y,
        };
      }),
    )
    .sort((a, b) => a.at - b.at);
};
