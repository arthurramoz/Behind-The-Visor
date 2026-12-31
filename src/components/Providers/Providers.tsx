'use client';

import { PropsWithChildren } from 'react';
import { ThemeProvider } from 'styled-components';

import StyledComponentsRegistry from '@/libs/registry';
import { SettingsProvider } from '@/hooks/useSettings';
import { GlobalStyle } from '@/styles/global';
import { theme } from '@/styles/theme';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

const Providers = ({ children }: PropsWithChildren) => {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <GlobalStyle />
          <SettingsProvider>{children}</SettingsProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
};

export default Providers;
