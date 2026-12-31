import gsap from 'gsap';

const find = (holder: HTMLElement) => ({
  letters: holder.querySelectorAll('[data-letter]'),
  pops: holder.querySelectorAll('[data-pop]'),
  swing: holder.querySelectorAll('[data-swing]'),
});

const resting = { x: 0, y: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1 };

export const showItems = (holder: HTMLElement, calm: boolean) => {
  const { letters, pops, swing } = find(holder);
  if (calm) {
    [letters, pops, swing].forEach(group => gsap.set(group, resting));
    return;
  }

  gsap.fromTo(
    swing,
    {
      yPercent: -130,
      rotation: i => (i % 2 ? 14 : -14),
      scale: 1,
      opacity: 1,
    },
    {
      ...resting,
      duration: 0.9,
      delay: 0.28,
      stagger: 0.08,
      ease: 'elastic.out(0.9, 0.6)',
      overwrite: true,
    },
  );
  gsap.fromTo(
    letters,
    {
      yPercent: -220,
      rotation: i => (i % 2 ? 70 : -70),
      scale: 0.3,
      opacity: 0,
    },
    {
      ...resting,
      duration: 0.7,
      delay: 0.38,
      stagger: 0.015,
      ease: 'elastic.out(1, 0.5)',
      overwrite: true,
    },
  );
  gsap.fromTo(
    pops,
    { y: 90, rotation: i => (i % 2 ? 30 : -30), scale: 0, opacity: 1 },
    {
      ...resting,
      duration: 0.65,
      delay: 0.55,
      stagger: 0.02,
      ease: 'elastic.out(1, 0.55)',
      overwrite: true,
    },
  );
};

export const hideItems = (holder: HTMLElement, calm: boolean) => {
  const { letters, pops, swing } = find(holder);
  const leaving = { duration: calm ? 0 : 0.3, overwrite: true };

  gsap.to(letters, {
    ...leaving,
    yPercent: -160,
    opacity: 0,
    rotation: i => (i % 2 ? -40 : 40),
    stagger: calm ? 0 : 0.012,
    ease: 'back.in(2)',
  });
  gsap.to(pops, {
    ...leaving,
    scale: 0,
    stagger: calm ? 0 : { each: 0.015, from: 'end' },
    ease: 'back.in(2)',
  });
  gsap.to(swing, {
    ...leaving,
    duration: calm ? 0 : 0.45,
    yPercent: -130,
    rotation: i => (i % 2 ? -10 : 10),
    stagger: calm ? 0 : 0.05,
    ease: 'power3.in',
  });
};
