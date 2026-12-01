import type { Metadata } from 'next';
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const display = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-display',
  adjustFontFallback: false,
});

const sans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

const title = 'Oguzhan Durace | AI product owner who builds';
const description =
  'Product owner who also builds. Seven years of business platforms at Accenture, a Shell subsidiary and a B2B marketplace, now putting AI into daily work and shipping own products. Berlin.';

export const metadata: Metadata = {
  metadataBase: new URL('https://dureys.github.io'),
  alternates: { canonical: '/' },
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://dureys.github.io',
    siteName: 'Oguzhan Durace',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/portrait.jpg', width: 1040, height: 1300, alt: 'Oguzhan Durace' }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
