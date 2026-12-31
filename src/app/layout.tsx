import Providers from '@/components/Providers/Providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Site Imersivo',
  description:
    'Abertura interativa: passe o mouse ou o dedo para revelar o capacete.',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
