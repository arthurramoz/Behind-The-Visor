export const revealConfig = {
  radius: { small: 0.14, medium: 0.2, large: 0.28 },
  trailPoints: 12,
  trailSpeed: { short: 40, medium: 20 },
  strokePoints: 29,
  drop: { neck: 0.42, reach: 1.35, taper: 0.75, tip: 0.07 },
  sway: { height: 0.04, waves: 6.5, speed: 5 },
  calming: 0.6,
  wobble: 0.09,
  followDuration: 0.35,
};

export const blobConfig = {
  restDelay: 0.5,
  fadeDuration: 1.2,
  firstPassDelay: 3,
  nextPassDelay: 4,
  passScale: 0.38,
  passWobble: 0.035,
  speed: 1.15,
  heights: { top: 0.2, bottom: 0.55 },
  sway: 0.07,
};

export const headGrowthConfig = {
  center: { x: 0.5, y: 0.31 },
  near: 0.2,
  far: 0.6,
  scale: 1.35,
  speed: 7,
};
