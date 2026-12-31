import type { ReactNode } from 'react';
import {
  Body,
  Edge,
  Face,
  Fill,
  FillClip,
  Ring,
  FluidColors,
  FluidRoot,
} from './styles';
import { useFluidMotion } from './useFluidMotion';

interface FluidButtonProps {
  colors: FluidColors;
  filled?: boolean;
  children: ReactNode;
  glyph?: ReactNode;
  filledGlyph?: ReactNode;
}

const FluidButton = ({
  colors,
  filled = false,
  children,
  glyph,
  filledGlyph = glyph,
}: FluidButtonProps) => {
  const { rootRef, bodyRef, fillRef } = useFluidMotion(filled);

  return (
    <FluidRoot ref={rootRef}>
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
    </FluidRoot>
  );
};

export default FluidButton;
