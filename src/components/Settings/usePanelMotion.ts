import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

/** Quanto a borda de baixo curva no meio do caminho, em relação à altura da tela. */
const CURVE = 0.09;
/** Quanto o site desce junto com a tela nova. */
const PAGE_SHIFT = 0.14;

const hiddenItem = 'inset(0% 0% 100% 0%)';
const shownItem = 'inset(-10% -10% -10% -10%)';

/** A tela desce de cima com a borda curva; depois o conteúdo aparece, um item por vez. */
export const usePanelMotion = (open: boolean, calm: boolean) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const progress = useRef({ value: 0 });

  useGSAP(
    () => {
      const page = pageRef.current;
      const panel = panelRef.current;
      if (!page || !panel || (!open && progress.current.value === 0)) return;

      const items = panel.querySelectorAll('[data-rise]');

      const draw = () => {
        const { value } = progress.current;
        const { offsetWidth: width, offsetHeight: height } = panel;
        const side = value * height;
        const middle = side + Math.sin(value * Math.PI) * height * CURVE * 2;
        panel.style.clipPath = `path("M0 0H${width}V${side}Q${
          width / 2
        } ${middle} 0 ${side}Z")`;
        gsap.set(page, { y: value * height * PAGE_SHIFT });
      };
      const finish = () => {
        // Aberta, sem recorte: a tela acompanha qualquer mudança de tamanho da janela.
        panel.style.clipPath = 'none';
        gsap.set(page, { clearProps: 'transform' });
        if (open) return;
        gsap.set(panel, { visibility: 'hidden' });
        // Já escondida: na próxima vez, abre do começo.
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
      };

      gsap.set(panel, { visibility: 'visible' });
      gsap.to(progress.current, {
        value: open ? 1 : 0,
        duration: calm ? 0 : 0.65,
        delay: open || calm ? 0 : 0.15,
        ease: open ? 'power3.out' : 'power2.inOut',
        overwrite: true,
        onUpdate: draw,
        onComplete: finish,
      });

      if (open) {
        gsap.fromTo(
          items,
          { clipPath: hiddenItem, y: -16 },
          {
            clipPath: shownItem,
            y: 0,
            duration: calm ? 0 : 0.55,
            delay: calm ? 0 : 0.25,
            stagger: calm ? 0 : 0.06,
            ease: 'power3.out',
            overwrite: true,
          },
        );
      } else {
        gsap.to(items, {
          clipPath: hiddenItem,
          duration: calm ? 0 : 0.25,
          ease: 'power2.in',
          overwrite: true,
        });
      }
    },
    { dependencies: [open] },
  );

  return { pageRef, panelRef, scrollRef };
};
