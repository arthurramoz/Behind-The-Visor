import interlagos from '@/data/interlagos.json';
import { buildSegments, trackLineWidth } from './trackView';

const toChannel = (value: number) => Math.round((value + 1) * 127.5);

export const lapColor = (at: number) => {
  const angle = (at % 1) * Math.PI * 2;
  return `rgb(${toChannel(Math.cos(angle))}, ${toChannel(Math.sin(angle))}, 0)`;
};

export const drawTrackMap = (
  screen: { width: number; height: number },
  scale: number,
) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(screen.width * scale);
  canvas.height = Math.round(screen.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return canvas;

  context.scale(scale, scale);
  context.lineWidth = trackLineWidth(screen);
  context.lineCap = 'round';
  buildSegments(interlagos, screen).forEach(
    ({ at, fromX, fromY, toX, toY }) => {
      context.strokeStyle = lapColor(at);
      context.beginPath();
      context.moveTo(fromX, fromY);
      context.lineTo(toX, toY);
      context.stroke();
    },
  );
  return canvas;
};
