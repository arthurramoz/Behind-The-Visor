import Providers from '@/components/Providers/Providers';
import { theme } from '@/styles/theme';
import { siteUrl } from '@/utils/siteUrl';
import type { Metadata, Viewport } from 'next';
import { Saira_Condensed, Saira_Stencil_One } from 'next/font/google';

const display = Saira_Condensed({
  weight: '900',
  subsets: ['latin'],
  variable: '--font-display',
});

const stencil = Saira_Stencil_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-stencil',
});

const title = 'Behind the Visor';
const description = 'Passe o mouse ou o dedo e veja o capacete do piloto.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [{ url: '/brand/icon.svg', type: 'image/svg+xml' }],
    apple: '/brand/apple-icon.png',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/brand/share.jpg', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: theme.colors.sky };

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt-BR" className={`${display.variable} ${stencil.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
