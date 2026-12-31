'use client';

import LogoMark from './LogoMark';
import { Container } from './styles';

interface LogoProps {
  /** Versão para fundo escuro. */
  light?: boolean;
}

const Logo = ({ light }: LogoProps) => (
  <Container $light={light}>
    <LogoMark light={light} />
    <span>Behind the Visor</span>
  </Container>
);

export default Logo;
