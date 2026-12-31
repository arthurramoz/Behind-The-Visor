import { useId } from 'react';
import { useTheme } from 'styled-components';

/** Capacete com a viseira meio aberta. O mesmo desenho do favicon, em public/brand/icon.svg. */
const LogoMark = ({ light }: { light?: boolean }) => {
  const { colors } = useTheme();
  const visorId = useId();

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <clipPath id={visorId}>
        <path d="M6.5 23C14 20 23 19 32 19s18 1 25.5 4c1 7-.2 14-3.5 19.5C47.5 45 40 46 32 46s-15.5-1-22-3.5C6.7 37 5.5 30 6.5 23Z" />
      </clipPath>
      <path
        fill={light ? colors.white : colors.navy}
        d="M32 2C14 2 4 15 4 32c0 11 3 19 8 25 3 3 7 5 11 5h18c4 0 8-2 11-5 5-6 8-14 8-25C60 15 50 2 32 2Z"
      />
      <g clipPath={`url(#${visorId})`}>
        <path fill={colors.sky} d="M0 0h64v64H0z" />
        <circle cx="23" cy="32.5" r="5.5" fill={colors.navy} />
        <path
          fill={colors.signal}
          d="M35 16c5 6-1 11 2 17 3 5-1 9 2 15h25V16Z"
        />
      </g>
    </svg>
  );
};

export default LogoMark;
