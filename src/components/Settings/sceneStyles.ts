import styled, { css, keyframes } from 'styled-components';

const spring = '0.85s cubic-bezier(0.3, 1.35, 0.4, 1)';

const appear = keyframes`
  from { opacity: 0; }
`;

const short = css`(max-height: ${({ theme }) => theme.breakpoints.short})`;

const tall = css`(max-aspect-ratio: ${({ theme }) => theme.breakpoints.tall})`;

export const Stage = styled.div`
  --inset: clamp(0.6rem, 1.1vw, 1rem);
  --gap: clamp(0.5rem, 1vw, 0.9rem);
  --narrow: clamp(7rem, 18vw, 18rem);
  --taken: calc(2 * (var(--narrow) + var(--gap)));
  --wide: calc(100vw - 2 * var(--inset) - var(--taken));
  position: relative;
  height: 100%;
  min-height: 20rem;
  padding: var(--inset);

  @media ${tall} {
    --narrow: clamp(5.25rem, 12svh, 8rem);
    --wide: calc(100svh - 2 * var(--inset) - var(--taken));
    min-height: 34rem;
  }
`;

export const Scenes = styled.div`
  display: flex;
  gap: var(--gap);
  height: 100%;

  @media ${tall} {
    flex-direction: column;
  }
`;

export const SceneArea = styled.div<{ $active: boolean }>`
  flex: none;
  width: ${({ $active }) =>
    $active ? 'calc(100% - var(--taken))' : 'var(--narrow)'};
  transition: width ${spring}, height ${spring};

  @media ${tall} {
    width: 100%;
    height: ${({ $active }) =>
      $active ? 'calc(100% - var(--taken))' : 'var(--narrow)'};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Figure = styled.svg`
  position: absolute;
  bottom: 0;
  left: 50%;
  height: 74cqh;
  aspect-ratio: 16 / 9;
  overflow: visible;
  pointer-events: none;
  transform: translateX(-50%);
  transform-origin: 50% 100%;
  transition: transform ${spring};

  circle {
    transition: r 0.35s ease-out, cx 0.35s ease-out, cy 0.35s ease-out;
  }

  @media ${tall} {
    top: calc(54cqh - 7.5rem);
    bottom: auto;
    height: calc(var(--wide) * 0.74);
  }

  @media ${short} {
    height: 70cqh;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    circle {
      transition: none;
    }
  }
`;

export const SceneCard = styled.label<{ $color: string; $active: boolean }>`
  position: relative;
  display: block;
  height: 100%;
  overflow: clip;
  container-type: size;
  border-radius: clamp(1.75rem, 3.6vw, 3.5rem);
  background: ${({ $color }) => $color};
  cursor: ${({ $active }) => ($active ? 'default' : 'pointer')};
  -webkit-tap-highlight-color: transparent;

  &:has(input:focus-visible) {
    box-shadow: 0 0 0 0.3rem ${({ theme }) => theme.colors.white};
  }

  @media ${tall} {
    ${Figure} {
      transform: translateX(${({ $active }) => ($active ? '-50%' : '-39%')});
    }
  }

  @media (hover: hover) {
    &:hover ${Figure} {
      transform: translateX(-50%)
        ${({ $active }) => !$active && 'scale(1.14) rotate(-3deg)'};
    }
  }
`;

export const HiddenRadio = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

export const SceneTrack = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--wide);
  height: 100%;
  transform: translate(-50%, -50%);
  animation: ${appear} 0.5s ease-out;

  @media ${tall} {
    width: 100%;
    height: var(--wide);
  }
`;

export const Name = styled.span<{ $letters: number }>`
  --fit: calc(86cqw / ${({ $letters }) => $letters * 0.47});
  position: absolute;
  top: calc(1.6rem + 6cqh);
  left: 7cqw;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: min(var(--fit), 32cqh);
  line-height: 0.9;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.navy};

  @media ${tall} {
    top: calc(1.6rem - 1.5cqh);
    left: 1.25rem;
    font-size: min(var(--fit), 0.6rem + 35cqh);
  }

  @media ${short} {
    top: 3.5rem;
    font-size: min(var(--fit) * 0.85, 30cqh);
  }
`;

export const Letter = styled.span`
  display: inline-block;

  span {
    display: inline-block;
  }
`;
