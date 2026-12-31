import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { prefersCalm } from '@/utils/prefersCalm';
import { blobShape, FULL_BLOB } from './blobShape';

gsap.registerPlugin(useGSAP);

const HOVER_REACH = 0.85;
const elastic = 'elastic.out(1.1, 0.35)';

export const useFluidMotion = (filled: boolean) => {
  const rootRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const blob = useRef({ x: 0, y: 0, radius: 0 });
  const inside = useRef(false);
  const mounted = useRef(false);
  const isFilled = useRef(filled);

  const grow = (radius: number, duration: number, ease: string) =>
    gsap.to(blob.current, {
      radius,
      ease,
      duration: prefersCalm() ? 0 : duration,
      overwrite: 'auto',
    });

  useGSAP(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const fill = fillRef.current;
    if (!root || !body || !fill) return;

    let drawn = '';
    const draw = (time: number) => {
      const { offsetWidth: width, offsetHeight: height } = fill;
      const { radius } = blob.current;
      const full = Math.hypot(width, height) * FULL_BLOB;
      let shape = blobShape(blob.current, prefersCalm() ? 0 : time);
      if (radius < 0.5) shape = 'circle(0px)';
      if (radius > 0.5 && radius >= full - 1) shape = 'none';
      if (shape === drawn) return;
      drawn = shape;
      fill.style.clipPath = shape;
    };
    gsap.ticker.add(draw);

    const locate = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      return {
        x: event.clientX - box.left,
        y: event.clientY - box.top,
        width: box.width,
        height: box.height,
      };
    };
    const lean = (event: PointerEvent) => {
      if (prefersCalm()) return;
      const { x, y, width, height } = locate(event);
      const across = x / width - 0.5;
      const down = y / height - 0.5;
      gsap.to(body, {
        x: across * 22,
        y: down * 16,
        rotation: across * 12,
        skewX: across * -10,
        scale: 1.12,
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };
    const settle = () => {
      gsap.to(body, {
        x: 0,
        y: 0,
        rotation: 0,
        skewX: 0,
        scale: 1,
        duration: prefersCalm() ? 0 : 1.1,
        ease: elastic,
        overwrite: true,
      });
    };

    const enter = (event: PointerEvent) => {
      inside.current = true;
      const { x, y, height } = locate(event);
      if (blob.current.radius < 1) Object.assign(blob.current, { x, y });
      if (event.pointerType === 'touch') return;
      if (!isFilled.current) grow(height * HOVER_REACH, 0.5, 'back.out(2)');
      lean(event);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const { x, y } = locate(event);
      if (!isFilled.current) {
        gsap.to(blob.current, { x, y, duration: 0.3, overwrite: 'auto' });
      }
      lean(event);
    };
    const leave = () => {
      inside.current = false;
      if (!isFilled.current) grow(0, 0.45, 'power2.in');
      settle();
    };
    const press = () => {
      if (prefersCalm()) return;
      gsap.to(body, { scale: 0.82, duration: 0.12, overwrite: 'auto' });
    };

    const events = new AbortController();
    const { signal } = events;
    root.addEventListener('pointerenter', enter, { signal });
    root.addEventListener('pointermove', move, { signal });
    root.addEventListener('pointerleave', leave, { signal });
    root.addEventListener('pointercancel', leave, { signal });
    root.addEventListener('pointerdown', press, { signal });
    root.addEventListener('pointerup', settle, { signal });

    return () => {
      events.abort();
      gsap.ticker.remove(draw);
      gsap.killTweensOf(blob.current);
    };
  });

  useGSAP(
    () => {
      const fill = fillRef.current;
      const body = bodyRef.current;
      if (!fill || !body) return;
      const { offsetWidth: width, offsetHeight: height } = fill;
      isFilled.current = filled;
      if (!inside.current && blob.current.radius < 1) {
        Object.assign(blob.current, { x: width / 2, y: height / 2 });
      }

      const duration = mounted.current ? 0.9 : 0;
      if (filled) {
        grow(Math.hypot(width, height) * FULL_BLOB, duration, 'power3.out');
      } else {
        grow(0, duration * 0.6, 'power3.inOut');
      }
      if (filled && mounted.current && !prefersCalm()) {
        gsap.fromTo(
          body,
          { scale: 0.75, rotation: -7 },
          {
            scale: 1,
            rotation: 0,
            duration: 1.2,
            ease: elastic,
            overwrite: 'auto',
          },
        );
      }
      mounted.current = true;
    },
    { dependencies: [filled] },
  );

  return { rootRef, bodyRef, fillRef };
};
