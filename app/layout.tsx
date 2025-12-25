import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Ocean Is Our Beginning | Ocean Conservation',
  description: 'An immersive, educational landing page about the ocean, designed to inspire awareness and action for ocean conservation.',
  keywords: ['ocean', 'conservation', 'marine life', 'environment', 'climate change'],
  authors: [{ name: 'Sea Website Team' }],
  openGraph: {
    title: 'The Ocean Is Our Beginning',
    description: 'An immersive, educational landing page about the ocean',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

