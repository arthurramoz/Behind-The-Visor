import gsap from 'gsap';
import { prefersCalm } from '@/utils/prefersCalm';
import { blobConfig, revealConfig } from './config';
import { gatherTrail, TrailHead } from './trail';

interface BlobMotionOptions {
  aspect: number;
  getRadius: () => number;
  getTrailSpeed: () => number;
  getEdges: () => { left: number; right: number };
  isCovered: () => boolean;
}

const VISIBLE_RADIUS = 0.01;

export const createBlobMotion = ({
  aspect,
  getRadius,
  getTrailSpeed,
  getEdges,
  isCovered,
}: BlobMotionOptions) => {
  const head: TrailHead & { wobble: number } = {
    x: aspect * 0.28,
    y: 0.3,
    radius: 0,
    wobble: revealConfig.wobble,
  };
  const trail = new Float32Array(revealConfig.trailPoints * 3);
  let following = false;
  let fromLeft = true;
  let passing: gsap.core.Timeline | undefined;

  gatherTrail(trail, head);

  const pass = () => {
    if (isCovered()) {
      waitToPass(blobConfig.firstPassDelay);
      return;
    }
    const { speed, heights, sway } = blobConfig;
    const { left, right } = getEdges();
    const radius = getRadius() * blobConfig.passScale;
    const tail = (speed * revealConfig.trailPoints) / getTrailSpeed();
    const before = left - radius * 1.5;
    const after = right + radius * 1.5;
    const duration = (after - before + tail) / speed;
    const y = gsap.utils.random(heights.top, heights.bottom);

    head.x = fromLeft ? before : after;
    head.y = y;
    head.radius = radius;
    head.wobble = blobConfig.passWobble;
    gatherTrail(trail, head);

    passing = gsap
      .timeline({
        onComplete: () => waitToPass(blobConfig.nextPassDelay),
      })
      .to(head, {
        x: fromLeft ? after + tail : before - tail,
        duration,
        ease: 'none',
      })
      .to(
        head,
        {
          keyframes: { y: [y, y - sway, y + sway, y] },
          duration,
          ease: 'sine.inOut',
        },
        0,
      )
      .set(head, { radius: 0 });
    fromLeft = !fromLeft;
  };

  const nextPass = gsap.delayedCall(blobConfig.firstPassDelay, pass).pause();

  const waitToPass = (delay: number) => {
    if (!prefersCalm()) nextPass.delay(delay).restart(true);
  };

  const shrink = (duration: number, ease: string) => {
    following = false;
    gsap.killTweensOf(head, 'radius');
    gsap.to(head, {
      radius: 0,
      duration: prefersCalm() ? 0 : duration,
      ease,
      onComplete: () => waitToPass(blobConfig.firstPassDelay),
    });
  };

  const rest = gsap
    .delayedCall(blobConfig.restDelay, () =>
      shrink(blobConfig.fadeDuration, 'power1.inOut'),
    )
    .pause();

  const intro = gsap.timeline({
    paused: prefersCalm(),
    delay: 0.6,
    onComplete: () => waitToPass(blobConfig.firstPassDelay),
  });
  intro
    .to(head, { radius: getRadius(), duration: 0.7, ease: 'power2.out' })
    .to(
      head,
      { x: aspect * 0.56, y: 0.26, duration: 1.8, ease: 'sine.inOut' },
      0,
    )
    .to(head, { x: aspect * 0.5, y: 0.4, duration: 1.2, ease: 'sine.inOut' })
    .to(head, { radius: 0, duration: 0.8, ease: 'power2.in' }, '>0.4');

  const stopWandering = () => {
    intro.kill();
    passing?.kill();
    nextPass.pause();
  };

  return {
    head,
    trail,
    isFollowing: () => following,
    follow: ({ x, y }: { x: number; y: number }) => {
      const calm = prefersCalm();
      stopWandering();
      if (!following) {
        following = true;
        gsap.killTweensOf(head);
        if (head.radius < VISIBLE_RADIUS) {
          head.x = x;
          head.y = y;
          gatherTrail(trail, head);
        }
        gsap.to(head, {
          radius: getRadius(),
          wobble: revealConfig.wobble,
          duration: calm ? 0 : 0.5,
          ease: 'power2.out',
        });
      }
      gsap.to(head, {
        x,
        y,
        duration: calm ? 0 : revealConfig.followDuration,
        ease: 'power3.out',
        overwrite: 'auto',
      });
      if (!calm) rest.restart(true);
    },
    release: () => {
      rest.pause();
      if (following) shrink(0.6, 'power2.inOut');
    },
    destroy: () => {
      stopWandering();
      nextPass.kill();
      rest.kill();
      gsap.killTweensOf(head);
    },
  };
};
