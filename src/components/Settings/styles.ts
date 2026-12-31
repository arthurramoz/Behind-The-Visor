import styled from 'styled-components';

/** Corta o que passa da borda enquanto a página desce, para não surgir barra de rolagem. */
export const PageClip = styled.div`
  overflow: clip;
`;

export const CornerButton = styled.button<{ $light?: boolean }>`
  position: absolute;
  z-index: 2;
  top: clamp(1rem, 2.6vw, 2rem);
  right: clamp(1rem, 2.6vw, 3rem);
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 0.75rem;
  outline: none;
  background: ${({ theme, $light }) =>
    $light ? theme.colors.white : theme.colors.navy};
  color: ${({ theme, $light }) =>
    $light ? theme.colors.navy : theme.colors.white};

  svg {
    width: 1.625rem;
    height: 1.625rem;
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px
        ${({ theme, $light }) =>
          $light ? theme.colors.navy : theme.colors.white},
      0 0 0 6px ${({ theme }) => theme.colors.signal};
  }
`;

export const Panel = styled.div`
  position: fixed;
  z-index: 10;
  inset: 0;
  overflow: clip;
  background: ${({ theme }) => theme.colors.navy};
  color: ${({ theme }) => theme.colors.white};
  visibility: hidden;
`;

/**
 * Só as opções rolam, abaixo do topo. Se a área que rola ocupar a tela inteira, o Chrome do
 * celular esconde a barra do navegador, e a página inicial volta fora do lugar.
 */
export const ScrollArea = styled.div`
  position: absolute;
  inset: 5rem 0 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scroll-behavior: auto;
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
  gap: clamp(1.5rem, 6vw, 7rem);
  max-width: 82rem;
  min-height: 100%;
  margin: 0 auto;
  padding: 1rem clamp(1rem, 2.6vw, 3rem) 2.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.phone}) {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 1.5rem;
  }
`;

export const PreviewFrame = styled.div`
  aspect-ratio: 4 / 5;
  max-height: calc(100svh - 8.5rem);
  overflow: clip;

  /* Tela baixa: a miniatura fica parada enquanto as opções rolam. */
  @media (max-height: 640px) {
    position: sticky;
    top: 1rem;
    align-self: start;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  circle {
    transition: r 0.35s ease-out, cx 0.35s ease-out, cy 0.35s ease-out;
  }

  rect {
    transition: fill 0.35s ease-out;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.phone}) {
    aspect-ratio: auto;
    height: 26svh;
  }

  @media (prefers-reduced-motion: reduce) {
    circle,
    rect {
      transition: none;
    }
  }
`;

export const Form = styled.div`
  display: grid;
  gap: clamp(1.1rem, 2.8svh, 1.9rem);

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(2.75rem, 5.6vw, 5.5rem);
    font-weight: 900;
    line-height: 1;
  }
`;

export const Group = styled.fieldset`
  min-width: 0;
  border: 0;

  legend {
    margin-bottom: 0.6rem;
    font-size: 1.0625rem;
  }
`;

export const Choices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;

export const Choice = styled.label`
  position: relative;
  cursor: pointer;

  input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  span {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 3rem;
    padding: 0 1.1rem;
    border-radius: 0.75rem;
    box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.navyLight};
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.375rem;
    line-height: 1;
  }

  input:checked + span {
    background: ${({ theme }) => theme.colors.sky};
    box-shadow: none;
    color: ${({ theme }) => theme.colors.navy};
  }

  input:focus-visible + span {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.navy},
      0 0 0 6px ${({ theme }) => theme.colors.signal};
  }
`;

/** As duas cores da paleta: metade fundo, metade mancha. */
export const Swatch = styled.i<{ $colors: { sky: string; signal: string } }>`
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid ${({ theme }) => theme.colors.white};
  border-radius: 50%;
  background: linear-gradient(
    90deg,
    ${({ $colors }) => `${$colors.sky} 50%, ${$colors.signal} 50%`}
  );
`;

export const Note = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.sky};
`;
