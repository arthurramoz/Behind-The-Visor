import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { prefersCalm } from '@/utils/prefersCalm';
import { Gaze, parallaxConfig, tiltMatrix, toCssMatrix } from './parallax';
import { trailEase } from './trail';

gsap.registerPlugin(useGSAP);

const STILL = 0.0005;

const toGaze = (clientX: number, clientY: number, box: DOMRect): Gaze => ({
  x: gsap.utils.clamp(-1, 1, ((clientX - box.left) / box.width) * 2 - 1),
  y: gsap.utils.clamp(-1, 1, ((clientY - box.top) / box.height) * 2 - 1),
});

const toTranslate = (gaze: Gaze, slide: Gaze, height: number) =>
  `${gaze.x * slide.x * height}px ${gaze.y * slide.y * height}px`;

export const useParallax = () => {
  const stageRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const wordsRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const gaze = useRef<Gaze>({ x: 0, y: 0 });

  useGSAP(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const photo = photoRef.current;
    const words = wordsRef.current;
    const track = trackRef.current;
    if (!stage || !frame || !photo || !words || !track) return;

    const target: Gaze = { x: 0, y: 0 };
    const { followSpeed, wordsSlide, trackSlide } = parallaxConfig;

    const move = (_time: number, deltaMs: number) => {
      const { x, y } = gaze.current;
      const away = Math.hypot(target.x - x, target.y - y);
      if (away === 0) return;
      const ease = away < STILL ? 1 : trailEase(followSpeed, deltaMs);
      const next = {
        x: x + (target.x - x) * ease,
        y: y + (target.y - y) * ease,
      };
      const height = frame.offsetHeight;
      gaze.current = next;
      photo.style.transform = toCssMatrix(tiltMatrix(next), height);
      words.style.translate = toTranslate(next, wordsSlide, height);
      track.style.translate = toTranslate(next, trackSlide, height);
    };
    gsap.ticker.add(move);

    const look = (clientX: number, clientY: number) => {
      if (prefersCalm()) return;
      Object.assign(
        target,
        toGaze(clientX, clientY, stage.getBoundingClientRect()),
      );
    };
    const rest = () => Object.assign(target, { x: 0, y: 0 });
    const onMouse = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') look(event.clientX, event.clientY);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') rest();
    };
    const onTouch = ({ touches }: TouchEvent) =>
      look(touches[0].clientX, touches[0].clientY);

    const events = new AbortController();
    const passive = { passive: true, signal: events.signal };
    stage.addEventListener('pointermove', onMouse, passive);
    stage.addEventListener('pointerleave', onLeave, passive);
    stage.addEventListener('touchstart', onTouch, passive);
    stage.addEventListener('touchmove', onTouch, passive);
    stage.addEventListener('touchend', rest, passive);
    stage.addEventListener('touchcancel', rest, passive);

    return () => {
      events.abort();
      gsap.ticker.remove(move);
    };
  });

  return { stageRef, frameRef, photoRef, wordsRef, trackRef, gaze };
};
