import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { forwardRef, MutableRefObject, useEffect, useRef } from 'react';
import interlagos from '@/data/interlagos.json';
import { prefersCalm } from '@/utils/prefersCalm';
import { drawRace } from './drawRace';
import { buildLapTimes } from './lapTimes';
import { RaceMoment, raceMoment } from './raceMoment';
import { Track, TrackCanvas } from './styles';
import { buildSegments, Segment, trackLineWidth } from './trackView';

gsap.registerPlugin(useGSAP);

const MAX_PIXEL_RATIO = 2;

interface RaceTrackProps {
  color: string;
  momentRef?: MutableRefObject<RaceMoment>;
}

const RaceTrack = forwardRef<HTMLDivElement, RaceTrackProps>(
  ({ color, momentRef }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const chosenColor = useRef(color);

    useEffect(() => {
      chosenColor.current = color;
    }, [color]);

    useGSAP(() => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext('2d');
      if (!canvas || !context || prefersCalm()) return;

      const times = buildLapTimes(interlagos.line, interlagos.lapLength);
      let segments: Segment[] = [];
      let lineWidth = 0;
      let seconds = 0;

      const observer = new ResizeObserver(() => {
        const { offsetWidth: width, offsetHeight: height } = canvas;
        const scale = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
        canvas.width = width * scale;
        canvas.height = height * scale;
        context.scale(scale, scale);
        lineWidth = trackLineWidth({ width, height });
        segments = buildSegments(interlagos, { width, height });
      });
      observer.observe(canvas);

      const race = (_time: number, deltaMs: number) => {
        if (canvas.closest('[inert]')) return;
        seconds += deltaMs / 1000;
        const moment = raceMoment(times, seconds);
        if (momentRef) momentRef.current = moment;
        context.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
        drawRace(context, {
          ...moment,
          segments,
          lineWidth,
          color: chosenColor.current,
        });
      };
      gsap.ticker.add(race);

      return () => {
        observer.disconnect();
        gsap.ticker.remove(race);
      };
    });

    return (
      <Track ref={ref} aria-hidden="true">
        <TrackCanvas ref={canvasRef} />
      </Track>
    );
  },
);

RaceTrack.displayName = 'RaceTrack';

export default RaceTrack;
