import { ButtonHTMLAttributes, forwardRef } from 'react';
import { useTheme } from 'styled-components';
import Visor from '@/components/Visor/Visor';
import { useSettings } from '@/hooks/useSettings';
import { CornerButton } from './styles';

interface CornerVisorProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  light?: boolean;
}

const CornerVisor = forwardRef<HTMLButtonElement, CornerVisorProps>(
  ({ light = false, children, ...props }, ref) => {
    const { colors, palettes } = useTheme();
    const { settings } = useSettings();
    const { signal, ink } = palettes[settings.palette];
    const base = light ? colors.white : colors.navy;
    const contrast = light ? colors.navy : colors.white;

    return (
      <CornerButton ref={ref} type="button" $ring={signal} {...props}>
        <Visor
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
        </Visor>
      </CornerButton>
    );
  },
);
CornerVisor.displayName = 'CornerVisor';

export default CornerVisor;
