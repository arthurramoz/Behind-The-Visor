export interface TrailHead {
  x: number;
  y: number;
  radius: number;
}

export interface PhotoBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const toPhotoPoint = (
  clientX: number,
  clientY: number,
  box: PhotoBox,
) => ({
  x: (clientX - box.left) / box.height,
  y: (clientY - box.top) / box.height,
});

export const trailEase = (speed: number, deltaMs: number) =>
  1 - Math.exp((-speed * deltaMs) / 1000);

export const gatherTrail = (trail: Float32Array, head: TrailHead) => {
  for (let i = 0; i < trail.length; i += 3) {
    trail[i] = head.x;
    trail[i + 1] = head.y;
  }
};

export const trailBounds = (trail: Float32Array, margin: number) => {
  const bounds = {
    left: Infinity,
    top: Infinity,
    right: -Infinity,
    bottom: -Infinity,
  };
  for (let i = 0; i < trail.length; i += 3) {
    const reach = trail[i + 2] + margin;
    bounds.left = Math.min(bounds.left, trail[i] - reach);
    bounds.right = Math.max(bounds.right, trail[i] + reach);
    bounds.top = Math.min(bounds.top, trail[i + 1] - reach);
    bounds.bottom = Math.max(bounds.bottom, trail[i + 1] + reach);
  }
  return bounds;
};

export const advanceTrail = (
  trail: Float32Array,
  head: TrailHead,
  ease: number,
  tailScale: number,
) => {
  const last = trail.length / 3 - 1;
  trail[0] = head.x;
  trail[1] = head.y;
  trail[2] = head.radius;

  for (let i = 1; i <= last; i += 1) {
    const at = i * 3;
    trail[at] += (trail[at - 3] - trail[at]) * ease;
    trail[at + 1] += (trail[at - 2] - trail[at + 1]) * ease;
    trail[at + 2] = head.radius * (1 - (1 - tailScale) * (i / last));
  }
};
