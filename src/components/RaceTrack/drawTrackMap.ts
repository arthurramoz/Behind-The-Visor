import interlagos from '@/data/interlagos.json';
import { buildSegments, trackLineWidth } from './trackView';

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
      context.strokeStyle = `rgb(${Math.round(at * 255)}, 0, 0)`;
      context.beginPath();
      context.moveTo(fromX, fromY);
      context.lineTo(toX, toY);
      context.stroke();
    },
  );
  return canvas;
};
