import type { ImageLoaderProps } from 'next/image';

const photoWidths = [960, 1440, 1920, 2560, 3840];

export const photoSizes =
  '(max-width: 600px) 160vw, (min-aspect-ratio: 16/9) 100vw, min(178vh, 290vw)';

export const photoLoader = ({
  src,
  width,
}: Pick<ImageLoaderProps, 'src' | 'width'>) => `${src}-${width}.webp`;

export const photoSrcSet = (src: string) =>
  photoWidths
    .map(width => `${photoLoader({ src, width })} ${width}w`)
    .join(', ');
