import styled from 'styled-components';

export const SignatureLink = styled.a`
  position: absolute;
  z-index: 1;
  bottom: calc(clamp(0.5rem, 1.6vw, 1.25rem) + env(safe-area-inset-bottom));
  left: calc(clamp(1rem, 2.6vw, 3rem) - 0.75rem);
  padding: 0.6rem 0.75rem;
  border-radius: 999px;
  outline: none;
  color: ${({ theme }) => theme.colors.navy};
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.25s ease-out, color 0.25s ease-out;

  @media (max-aspect-ratio: ${({ theme }) => theme.breakpoints.wide}) {
    background: ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.white};
  }

  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.colors.navy};
      color: ${({ theme }) => theme.colors.white};
    }
  }

  &:focus-visible {
    background: ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.white};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.white};
  }
`;
