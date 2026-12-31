import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { photoSrcSet } from './photoSources';

describe('photoSrcSet', () => {
  it.each(['/images/rosto', '/images/capacete'])(
    'só aponta para fotos que existem: %s',
    src => {
      const files = photoSrcSet(src)
        .split(', ')
        .map(item => item.split(' ')[0]);

      expect(files).toHaveLength(5);
      files.forEach(file => expect(existsSync(`public${file}`)).toBe(true));
    },
  );
});
