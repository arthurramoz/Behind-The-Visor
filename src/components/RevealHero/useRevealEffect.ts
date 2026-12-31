import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { useTheme } from 'styled-components';
import { drawTrackMap } from '@/components/RaceTrack/drawTrackMap';
import type { RaceMoment } from '@/components/RaceTrack/raceMoment';
import type { Settings } from '@/types/settings';
import { prefersCalm } from '@/utils/prefersCalm';
import { createBlobMotion } from './blobMotion';
import { headGrowthConfig, revealConfig } from './config';
import { createRevealRenderer } from './createRevealRenderer';
import { drawWords } from './drawWords';
import { headGrowth } from './headGrowth';
import { Gaze, invertMatrix, parallaxConfig, tiltMatrix } from './parallax';
import { photoSizes, photoSrcSet } from './photoSources';
import { calmWobble, shapeStroke } from './stroke';
import { advanceTrail, toPhotoPoint, trailEase } from './trail';
import { useParallax } from './useParallax';

gsap.registerPlugin(useGSAP);

const MAX_CANVAS_WIDTH = 3840;
const MAX_PIXEL_RATIO = 2;

const loadImage = async (src: string) => {
  const image = new Image();
  image.sizes = photoSizes;
  image.srcset = photoSrcSet(src);
  await image.decode();
  return image;
};

export const useRevealEffect = (revealSrc: string, settings: Settings) => {
  const { stageRef, frameRef, photoRef, wordsRef, trackRef, gaze } =
    useParallax();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const raceRef = useRef<RaceMoment>({ head: 0, tail: 0 });
  const { palettes } = useTheme();

  const chosen = useRef(settings);
  useEffect(() => {
    chosen.current = settings;
  }, [settings]);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      const frame = frameRef.current;
      const words = wordsRef.current;
      if (!stage || !canvas || !frame || !words) return;

      let cancelled = false;
      let stop: (() => void) | undefined;

      const start = (image: HTMLImageElement) => {
        const { strokePoints, trailSpeed } = revealConfig;
        const { wordsSlide, trackSlide } = parallaxConfig;
        const renderer = createRevealRenderer(canvas, image, strokePoints);
        const stroke = new Float32Array(strokePoints * 3);
        if (!renderer) return;

        const aspect = image.naturalWidth / image.naturalHeight;
        const blob = createBlobMotion({
          aspect,
          getRadius: () => revealConfig.radius[chosen.current.size],
          getTrailSpeed: () => trailSpeed[chosen.current.trail],
          isCovered: () => Boolean(stage.closest('[inert]')),
          getEdges: () => {
            const screen = canvas.getBoundingClientRect();
            const box = frame.getBoundingClientRect();
            return {
              left: toPhotoPoint(screen.left, screen.top, box).x,
              right: toPhotoPoint(screen.right, screen.top, box).x,
            };
          },
        });
        const { head, trail } = blob;
        let needsDraw = true;
        let growth = 1;

        const resize = () => {
          const screen = canvas.getBoundingClientRect();
          const photoBox = frame.getBoundingClientRect();
          const scale = Math.min(
            window.devicePixelRatio,
            MAX_PIXEL_RATIO,
            MAX_CANVAS_WIDTH / screen.width,
          );
          const { translate } = words.style;
          words.style.translate = 'none';
          renderer.setView({
            words: drawWords(words, screen, scale),
            track: drawTrackMap(screen, scale),
            photo: {
              left: (photoBox.left - screen.left) * scale,
              top: (photoBox.top - screen.top) * scale,
              width: photoBox.width * scale,
              height: photoBox.height * scale,
            },
          });
          words.style.translate = translate;
          needsDraw = true;
        };
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        document.fonts.ready.then(() => {
          if (!cancelled) resize();
        });

        const slide = (reach: Gaze) => ({
          x: gaze.current.x * reach.x,
          y: gaze.current.y * reach.y,
        });
        const render = (time: number, deltaMs: number) => {
          if (head.radius <= 0 && !needsDraw) return;
          const { trail: length, palette } = chosen.current;
          const ease = prefersCalm()
            ? 1
            : trailEase(trailSpeed[length], deltaMs);
          advanceTrail(trail, head, ease);
          const wanted = blob.isFollowing() ? headGrowth(head, aspect) : 1;
          growth +=
            (wanted - growth) * trailEase(headGrowthConfig.speed, deltaMs);
          const radius = head.radius * growth;
          const strokeLength = shapeStroke(trail, radius, stroke, time);
          renderer.draw({
            stroke,
            time: prefersCalm() ? 0 : time,
            wobble: calmWobble(head.wobble, strokeLength, radius),
            palette: palettes[palette],
            tilt: invertMatrix(tiltMatrix(gaze.current)),
            wordsShift: slide(wordsSlide),
            trackShift: slide(trackSlide),
            race: raceRef.current,
          });
          needsDraw = head.radius > 0;
        };
        gsap.ticker.add(render);

        const follow = (clientX: number, clientY: number) =>
          blob.follow(
            toPhotoPoint(clientX, clientY, frame.getBoundingClientRect()),
          );

        const onMouse = (event: PointerEvent) => {
          if (event.pointerType !== 'touch') {
            follow(event.clientX, event.clientY);
          }
        };
        const onLeave = (event: PointerEvent) => {
          if (event.pointerType !== 'touch') blob.release();
        };
        const onTouch = (event: TouchEvent) => {
          follow(event.touches[0].clientX, event.touches[0].clientY);
        };
        const events = new AbortController();
        const passive = { passive: true, signal: events.signal };
        stage.addEventListener('pointermove', onMouse, passive);
        stage.addEventListener('pointerleave', onLeave, passive);
        stage.addEventListener('touchstart', onTouch, passive);
        stage.addEventListener('touchmove', onTouch, passive);
        stage.addEventListener('touchend', blob.release, passive);
        stage.addEventListener('touchcancel', blob.release, passive);

        stop = () => {
          events.abort();
          observer.disconnect();
          gsap.ticker.remove(render);
          blob.destroy();
          renderer.destroy();
        };
      };

      loadImage(revealSrc)
        .then(image => {
          if (!cancelled) start(image);
        })
        .catch((error: unknown) =>
          console.error('Não foi possível carregar a segunda foto.', error),
        );

      return () => {
        cancelled = true;
        stop?.();
      };
    },
    { dependencies: [revealSrc] },
  );

  return {
    stageRef,
    frameRef,
    photoRef,
    wordsRef,
    trackRef,
    canvasRef,
    raceRef,
  };
};
