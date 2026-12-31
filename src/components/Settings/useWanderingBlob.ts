import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { trailEase } from '@/components/RevealHero/trail';
import type { Settings } from '@/types/settings';
import { prefersCalm } from '@/utils/prefersCalm';
import { wanderShape, wanderStroke } from './wander';

gsap.registerPlugin(useGSAP);

const SHAPE_SPEED = 9;

export const useWanderingBlob = (
  { size, trail }: Pick<Settings, 'size' | 'trail'>,
  startSeconds: number,
) => {
  const blobRef = useRef<SVGGElement>(null);
  const seconds = useRef(startSeconds);
  const shape = useRef(wanderShape({ size, trail }));

  useGSAP(
    () => {
      const blob = blobRef.current;
      if (!blob) return;

      const target = wanderShape({ size, trail });
      const circles = Array.from(blob.children);
      const draw = () =>
        wanderStroke(seconds.current, shape.current).forEach(
          ({ x, y, r }, i) => {
            circles[i].setAttribute('cx', x.toFixed(2));
            circles[i].setAttribute('cy', y.toFixed(2));
            circles[i].setAttribute('r', r.toFixed(2));
          },
        );

      if (prefersCalm()) {
        shape.current = target;
        draw();
        return;
      }

      const wander = (_time: number, deltaMs: number) => {
        if (blob.closest('[inert]')) return;
        const ease = trailEase(SHAPE_SPEED, deltaMs);
        const { radius, trailLength } = shape.current;
        seconds.current += deltaMs / 1000;
        shape.current = {
          radius: radius + (target.radius - radius) * ease,
          trailLength: trailLength + (target.trailLength - trailLength) * ease,
        };
        draw();
      };
      draw();
      gsap.ticker.add(wander);
      return () => gsap.ticker.remove(wander);
    },
    { dependencies: [size, trail], revertOnUpdate: true },
  );

  return blobRef;
};
