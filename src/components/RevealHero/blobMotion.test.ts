import gsap from 'gsap';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createBlobMotion } from './blobMotion';
import { blobConfig } from './config';

const RADIUS = 0.2;
const edges = { left: 0, right: 1.78 };
const PASSING_RADIUS = RADIUS * blobConfig.passScale;
const FADE_ON_LEAVE = 0.6;
const center = { x: 0.89, y: 0.4 };

let now = 100;
let covered = false;
let blob: ReturnType<typeof createBlobMotion>;

const wait = (seconds: number, onStep?: () => void) => {
  for (let passed = 0; passed < seconds; passed += 0.02) {
    now += 0.02;
    gsap.updateRoot(now);
    onStep?.();
  }
};

beforeEach(() => {
  gsap.ticker.remove(gsap.updateRoot);
  now += 1;
  gsap.updateRoot(now);
  covered = false;
  blob = createBlobMotion({
    aspect: 16 / 9,
    getRadius: () => RADIUS,
    getTrailSpeed: () => 20,
    getEdges: () => edges,
    isCovered: () => covered,
  });
});

afterEach(() => blob.destroy());

describe('movimento da bola', () => {
  it('diminui aos poucos até sumir com o mouse parado', () => {
    blob.follow(center);
    wait(blobConfig.restDelay);
    expect(blob.head.radius).toBeCloseTo(RADIUS);

    wait(blobConfig.fadeDuration / 2);
    const halfway = blob.head.radius;
    expect(halfway).toBeGreaterThan(0);
    expect(halfway).toBeLessThan(RADIUS);

    wait(blobConfig.fadeDuration / 2 + 0.1);
    expect(blob.head.radius).toBe(0);
  });

  it('volta ao tamanho normal se o mouse se mexer antes de sumir', () => {
    blob.follow(center);
    wait(blobConfig.restDelay + blobConfig.fadeDuration * 0.8);
    blob.follow({ x: 0.5, y: 0.3 });
    wait(0.5);

    expect(blob.head.radius).toBeCloseTo(RADIUS);
    expect(blob.head.x).toBeCloseTo(0.5);
  });

  it('não diminui enquanto o mouse se mexe', () => {
    for (let i = 0; i < 20; i += 1) {
      blob.follow({ x: i * 0.05, y: 0.4 });
      wait(0.3);
    }
    expect(blob.head.radius).toBeCloseTo(RADIUS);
  });

  it('atravessa a tela inteira, de uma borda até a outra', () => {
    const path: number[] = [];
    blob.follow(center);
    wait(0.2);
    blob.release();
    wait(FADE_ON_LEAVE + blobConfig.firstPassDelay);
    wait(3, () => {
      if (blob.head.radius > 0) path.push(blob.head.x);
    });

    expect(path[0]).toBeLessThan(edges.left - PASSING_RADIUS);
    expect(Math.max(...path)).toBeGreaterThan(edges.right + PASSING_RADIUS);
  });

  it('espera antes da primeira bola e espera mais entre uma e outra', () => {
    const waits: number[] = [];
    let empty = 0;
    blob.follow(center);
    wait(0.2);
    blob.release();
    wait(FADE_ON_LEAVE);
    wait(18, () => {
      if (blob.head.radius === 0) empty += 0.02;
      else if (empty > 0) {
        waits.push(empty);
        empty = 0;
      }
    });

    expect(waits[0]).toBeCloseTo(blobConfig.firstPassDelay, 0);
    expect(waits[1]).toBeCloseTo(blobConfig.nextPassDelay, 0);
    expect(waits[1]).toBeGreaterThan(waits[0]);
  });

  it('alterna o lado de entrada a cada bola', () => {
    const entries: number[] = [];
    let previous = 0;
    blob.follow(center);
    wait(0.2);
    blob.release();
    wait(FADE_ON_LEAVE);
    wait(26, () => {
      if (previous === 0 && blob.head.radius > 0) entries.push(blob.head.x);
      previous = blob.head.radius;
    });

    expect(entries.length).toBeGreaterThan(2);
    entries.forEach((x, i) => {
      if (i % 2 === 0) expect(x).toBeLessThan(edges.left);
      else expect(x).toBeGreaterThan(edges.right);
    });
  });

  it('entrega a bola ao mouse quando ele volta a se mexer', () => {
    blob.follow(center);
    blob.release();
    wait(FADE_ON_LEAVE + blobConfig.firstPassDelay + 0.5);
    expect(blob.head.radius).toBeCloseTo(PASSING_RADIUS);

    blob.follow({ x: 1.2, y: 0.5 });
    wait(0.6);
    expect(blob.head.radius).toBeCloseTo(RADIUS);
    expect(blob.head.x).toBeCloseTo(1.2);
    expect(blob.head.y).toBeCloseTo(0.5);
  });

  it('não passa bola enquanto as configurações cobrem a página', () => {
    covered = true;
    blob.follow(center);
    blob.release();
    wait(FADE_ON_LEAVE + 0.1);
    wait(8, () => expect(blob.head.radius).toBe(0));

    covered = false;
    wait(blobConfig.firstPassDelay + 0.1);
    expect(blob.head.radius).toBeCloseTo(PASSING_RADIUS);
  });
});
