'use client';

import { author } from '@/utils/author';
import { SignatureLink } from './styles';

const Signature = () => (
  <SignatureLink
    href={author.githubUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`By ${author.name}, abrir GitHub em outra aba`}
  >
    By {author.name}
  </SignatureLink>
);

export default Signature;
