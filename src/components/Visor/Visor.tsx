import type { ReactNode } from 'react';
import {
  Body,
  Edge,
  Face,
  Fill,
  FillClip,
  Ring,
  VisorColors,
  VisorRoot,
} from './styles';
import { useVisorMotion } from './useVisorMotion';

interface VisorProps {
  colors: VisorColors;
  filled?: boolean;
  children: ReactNode;
  glyph?: ReactNode;
  filledGlyph?: ReactNode;
}

const Visor = ({
  colors,
  filled = false,
  children,
  glyph,
  filledGlyph = glyph,
}: VisorProps) => {
  const { rootRef, bodyRef, fillRef } = useVisorMotion(filled);

  return (
    <VisorRoot ref={rootRef}>
      <Body ref={bodyRef}>
        <Ring />
        <Edge $color={colors.edge} />
        <Face $colors={colors}>
          {glyph}
          {children}
        </Face>
        <FillClip aria-hidden="true">
          <Fill ref={fillRef} $colors={colors}>
            {filled ? filledGlyph : glyph}
            {children}
          </Fill>
        </FillClip>
      </Body>
    </VisorRoot>
  );
};

export default Visor;
