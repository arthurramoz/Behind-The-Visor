import { ButtonHTMLAttributes, forwardRef } from 'react';
import { useTheme } from 'styled-components';
import FluidButton from '@/components/FluidButton/FluidButton';
import { useSettings } from '@/hooks/useSettings';
import { CornerButton } from './styles';

interface CornerActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  light?: boolean;
}

const CornerAction = forwardRef<HTMLButtonElement, CornerActionProps>(
  ({ light = false, children, ...props }, ref) => {
    const { colors, palettes } = useTheme();
    const { settings } = useSettings();
    const { signal, ink } = palettes[settings.palette];
    const base = light ? colors.white : colors.navy;
    const contrast = light ? colors.navy : colors.white;

    return (
      <CornerButton ref={ref} type="button" $ring={signal} {...props}>
        <FluidButton
          colors={{
            base,
            ink: contrast,
            edge: base,
            glyph: contrast,
            fill: signal,
            fillInk: ink,
          }}
        >
          {children}
        </FluidButton>
      </CornerButton>
    );
  },
);
CornerAction.displayName = 'CornerAction';

export default CornerAction;
