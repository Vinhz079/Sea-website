import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/layout/Header';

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
        <Header />
        {children}
        <Script id="vchat-widget" strategy="afterInteractive">
          {`var __vnp = {code : 30554,key:'', secret : '8a1a9ecc4713ec9cbc39fb0b22a26613'};(function() {var ga = document.createElement('script');ga.type = 'text/javascript';ga.async=true; ga.defer=true;ga.src = '//core.vchat.vn/code/tracking.js?v=15025'; var s = document.getElementsByTagName('script');s[0].parentNode.insertBefore(ga, s[0]);})();`}
        </Script>
      </body>
    </html>
  );
}

