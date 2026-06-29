import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://shubham-tiwari.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shubham Tiwari — Software Engineer @ Microsoft | AI & Distributed Systems',
    template: '%s | Shubham Tiwari',
  },
  description:
    'Shubham Tiwari is a Software Engineer at Microsoft building AI multi-agent systems, ' +
    'distributed platforms, and autonomous trading engines. Explore an interactive 3D portfolio.',
  keywords: [
    'Shubham Tiwari',
    'Software Engineer',
    'Microsoft',
    'AI Engineer',
    'Multi-agent systems',
    'Distributed Systems',
    'FastAPI',
    'Next.js',
    'React Three Fiber',
    '3D Portfolio',
  ],
  authors: [{ name: 'Shubham Tiwari' }],
  creator: 'Shubham Tiwari',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Shubham Tiwari — Software Engineer @ Microsoft',
    description:
      'Interactive 3D portfolio — AI multi-agent systems, distributed platforms, and autonomous trading engines.',
    siteName: 'Shubham Tiwari Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shubham Tiwari — Software Engineer @ Microsoft',
    description:
      'Interactive 3D portfolio — AI multi-agent systems & distributed platforms.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0c10',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme')||'emerald';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','emerald');}})();",
          }}
        />
      </head>
      <body className="text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
