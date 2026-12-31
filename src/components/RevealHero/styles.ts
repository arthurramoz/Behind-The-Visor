import Image from 'next/image';
import styled, { css } from 'styled-components';

export const Stage = styled.section`
  /* Largura da foto: cobre a tela e, no celular, mostra os ombros sem cortar o capacete. */
  --photo-width: max(100vw, min(177.78svh, 290vw));
  --photo-height: calc(var(--photo-width) * 0.5625);

  position: relative;
  height: 100svh;
  overflow: clip;
  background: ${({ theme }) => theme.colors.photoBackdrop};
  touch-action: pan-y pinch-zoom;
  user-select: none;
`;

const photoBox = css`
  position: absolute;
  top: max(0px, calc(100svh - var(--photo-height)));
  left: 50%;
  display: block;
  width: var(--photo-width);
  height: var(--photo-height);
  max-width: none;
  transform: translateX(-50%);

  /* No celular sobra fundo acima da foto: o topo se dissolve nele, sem emenda. */
  @media (max-aspect-ratio: 16 / 9) {
    mask-image: linear-gradient(to bottom, transparent, black 2.5%);
  }
`;

export const Photo = styled(Image)`
  ${photoBox}
`;

export const RevealCanvas = styled.canvas`
  ${photoBox}
  pointer-events: none;
`;
