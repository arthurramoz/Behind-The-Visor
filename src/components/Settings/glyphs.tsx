import type { Settings } from '@/types/settings';
import { Glyph } from './styles';

const blobRadius = { small: 5, medium: 8, large: 11 };
const tailLength = { short: 9, medium: 20, long: 34 };

export const SizeGlyph = ({ size }: { size: Settings['size'] }) => (
  <Glyph viewBox="0 0 24 24" $width={1.5} aria-hidden="true">
    <circle cx="12" cy="12" r={blobRadius[size]} />
  </Glyph>
);

export const TrailGlyph = ({ trail }: { trail: Settings['trail'] }) => {
  const tip = 38 - tailLength[trail];
  const width = 45 - tip;
  return (
    <Glyph
      viewBox={`${tip} 0 ${width} 24`}
      $width={width / 16}
      aria-hidden="true"
    >
      <path d={`M${tip} 12L38 5V19Z`} />
      <circle cx="38" cy="12" r="7" />
    </Glyph>
  );
};

export const EyeGlyph = () => (
  <Glyph viewBox="0 0 24 24" $width={1.5} aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
  </Glyph>
);

export const CheckGlyph = () => (
  <Glyph viewBox="0 0 24 24" $width={1.5} aria-hidden="true">
    <path d="M9.4 20L2 12.4l3.2-3.2 4.2 4.3L18.8 4 22 7.2Z" />
  </Glyph>
);
