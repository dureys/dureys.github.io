import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const sans = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-sans',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

const title = 'Oguzhan Durace | AI builder and product manager';
const description =
  'For seven years I built the systems that sales, support and operations teams work in. Now I upgrade them with AI, and I build it myself with a team of AI agents. Berlin.';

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
    images: [{ url: '/images/share.png', width: 1200, height: 630, alt: 'Oguzhan Durace, AI builder and product manager' }],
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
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
