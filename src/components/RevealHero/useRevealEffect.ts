import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { useTheme } from 'styled-components';
import type { Settings } from '@/types/settings';
import { prefersCalm } from '@/utils/prefersCalm';
import { revealConfig } from './config';
import { createRevealRenderer } from './createRevealRenderer';
import { drawWords } from './drawWords';
import { invertMatrix, parallaxConfig, tiltMatrix } from './parallax';
import { photoSizes, photoSrcSet } from './photoSources';
import { advanceTrail, gatherTrail, toPhotoPoint, trailEase } from './trail';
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
  const { stageRef, frameRef, photoRef, wordsRef, gaze } = useParallax();
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
        const { trailPoints, trailSpeed, tailScale, followDuration } =
          revealConfig;
        const { wordsSlide } = parallaxConfig;
        const chosenRadius = () => revealConfig.radius[chosen.current.size];
        const renderer = createRevealRenderer(canvas, image, trailPoints);
        if (!renderer) return;

        const aspect = image.naturalWidth / image.naturalHeight;
        const head = { x: aspect * 0.28, y: 0.3, radius: 0 };
        const trail = new Float32Array(trailPoints * 3);
        let needsDraw = true;

        gatherTrail(trail, head);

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
          renderer.setView(drawWords(words, screen, scale), {
            left: (photoBox.left - screen.left) * scale,
            top: (photoBox.top - screen.top) * scale,
            width: photoBox.width * scale,
            height: photoBox.height * scale,
          });
          words.style.translate = translate;
          needsDraw = true;
        };
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        document.fonts.ready.then(() => {
          if (!cancelled) resize();
        });

        const render = (time: number, deltaMs: number) => {
          if (head.radius < 0.001 && !needsDraw) return;
          const { trail: length, palette } = chosen.current;
          const ease = prefersCalm()
            ? 1
            : trailEase(trailSpeed[length], deltaMs);
          advanceTrail(trail, head, ease, tailScale);
          renderer.draw({
            trail,
            time: prefersCalm() ? 0 : time,
            wobble: revealConfig.wobble,
            palette: palettes[palette],
            tilt: invertMatrix(tiltMatrix(gaze.current)),
            wordsShift: {
              x: gaze.current.x * wordsSlide.x,
              y: gaze.current.y * wordsSlide.y,
            },
          });
          needsDraw = head.radius >= 0.001;
        };
        gsap.ticker.add(render);

        const intro = gsap.timeline({ paused: prefersCalm(), delay: 0.6 });
        intro
          .to(head, {
            radius: chosenRadius(),
            duration: 0.7,
            ease: 'power2.out',
          })
          .to(
            head,
            { x: aspect * 0.56, y: 0.26, duration: 1.8, ease: 'sine.inOut' },
            0,
          )
          .to(head, {
            x: aspect * 0.5,
            y: 0.4,
            duration: 1.2,
            ease: 'sine.inOut',
          })
          .to(head, { radius: 0, duration: 0.8, ease: 'power2.in' }, '>0.4');

        let visible = false;
        const follow = (clientX: number, clientY: number) => {
          intro.kill();
          const { x, y } = toPhotoPoint(
            clientX,
            clientY,
            frame.getBoundingClientRect(),
          );
          if (!visible) {
            visible = true;
            if (head.radius < 0.01) {
              gsap.killTweensOf(head);
              head.x = x;
              head.y = y;
              gatherTrail(trail, head);
            }
            gsap.to(head, {
              radius: chosenRadius(),
              duration: prefersCalm() ? 0 : 0.5,
              ease: 'power2.out',
            });
          }
          gsap.to(head, {
            x,
            y,
            duration: prefersCalm() ? 0 : followDuration,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        const hide = () => {
          if (!visible) return;
          visible = false;
          gsap.to(head, {
            radius: 0,
            duration: prefersCalm() ? 0 : 0.6,
            ease: 'power2.inOut',
            overwrite: 'auto',
          });
        };

        const onMouse = (event: PointerEvent) => {
          if (event.pointerType !== 'touch') {
            follow(event.clientX, event.clientY);
          }
        };
        const onLeave = (event: PointerEvent) => {
          if (event.pointerType !== 'touch') hide();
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
        stage.addEventListener('touchend', hide, passive);
        stage.addEventListener('touchcancel', hide, passive);

        stop = () => {
          events.abort();
          observer.disconnect();
          gsap.ticker.remove(render);
          intro.kill();
          gsap.killTweensOf(head);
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

  return { stageRef, frameRef, photoRef, wordsRef, canvasRef };
};
