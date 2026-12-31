import styled from 'styled-components';

export const Container = styled.div<{ $light?: boolean }>`
  position: absolute;
  z-index: 1;
  top: clamp(1rem, 2.6vw, 2rem);
  left: clamp(1rem, 2.6vw, 3rem);
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: ${({ theme, $light }) =>
    $light ? theme.colors.white : theme.colors.navy};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.375rem;
  line-height: 1;
  pointer-events: none;

  svg {
    width: 2.25rem;
    height: 2.25rem;
  }

  /* Tela em pé: o nome grande já aparece logo abaixo, então fica só o símbolo. */
  @media (max-aspect-ratio: 61/100) {
    span {
      display: none;
    }

    svg {
      width: 2.75rem;
      height: 2.75rem;
    }
  }
`;
