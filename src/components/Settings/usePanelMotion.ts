import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { prefersCalm } from '@/utils/prefersCalm';
import { curtainPath } from './curtainPath';
import { hideItems, showItems } from './itemsMotion';

gsap.registerPlugin(useGSAP);

export const usePanelMotion = (open: boolean) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const curtainsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const curtains = useRef([{ value: 0 }, { value: 0 }, { value: 0 }]);
  const motion = useRef<gsap.core.Timeline>();

  useGSAP(
    () => {
      const page = pageRef.current;
      const holder = curtainsRef.current;
      const first = curtains.current[0];
      if (!page || !holder || (!open && first.value === 0)) return;

      const layers = Array.from(holder.children) as HTMLElement[];
      const calm = prefersCalm();

      const draw = () => {
        const { innerHeight: height } = window;
        const { value } = first;
        const width = holder.offsetWidth;
        layers.forEach((layer, i) => {
          const progress = curtains.current[i].value;
          layer.style.clipPath = curtainPath(progress, width, height, i * 1.4);
        });
        page.style.transform = `translateY(${value * 40}%) rotate(${
          value * 7
        }deg) scale(${1 + value * 0.35})`;
      };
      const finish = () => {
        layers.forEach(layer => {
          layer.style.clipPath = 'none';
        });
        page.style.transform = '';
        if (open) return;
        gsap.set(layers, { visibility: 'hidden' });
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
      };

      motion.current?.kill();
      gsap.killTweensOf(curtains.current);
      draw();
      gsap.set(layers, { visibility: 'visible' });

      motion.current = gsap
        .timeline({ onUpdate: draw, onComplete: finish })
        .to(curtains.current, {
          value: open ? 1 : 0,
          duration: calm ? 0 : 0.8,
          delay: open || calm ? 0 : 0.2,
          ease: 'power3.inOut',
          stagger: { each: calm ? 0 : 0.09, from: open ? 'start' : 'end' },
        });

      if (open) showItems(holder, calm);
      else hideItems(holder, calm);
    },
    { dependencies: [open] },
  );

  return { pageRef, curtainsRef, scrollRef };
};
