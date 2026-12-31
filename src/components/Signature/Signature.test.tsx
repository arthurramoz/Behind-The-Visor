import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { expect, it } from 'vitest';
import { theme } from '@/styles/theme';
import Signature from './Signature';

it('leva ao GitHub do autor em outra aba', () => {
  render(
    <ThemeProvider theme={theme}>
      <Signature />
    </ThemeProvider>,
  );

  const link = screen.getByRole('link', { name: /By Arthur Moreira Ramos/ });

  expect(link.textContent).toBe('By Arthur Moreira Ramos');
  expect(link.getAttribute('href')).toBe('https://github.com/arthurramoz');
  expect(link.getAttribute('target')).toBe('_blank');
});
