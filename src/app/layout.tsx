import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/data/portfolio';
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

const SITE_TITLE = 'Shubham Tiwari — Software Engineer (ex-Microsoft)';
const SITE_DESCRIPTION =
  'Shubham Tiwari is a Software Engineer (ex-Microsoft) building AI multi-agent systems and ' +
  'distributed platforms — a hackathon-winning AutoGen bug-triage platform, Kafka rebuilt in ' +
  'Go, a C++20 game engine and 30+ AI solutions.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_TITLE} | AI & Distributed Systems`,
    template: '%s | Shubham Tiwari',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Shubham Tiwari',
    'Software Engineer',
    'AI Engineer',
    'ex-Microsoft',
    'Multi-agent systems',
    'AutoGen',
    'Model Context Protocol',
    'Distributed Systems',
    'FastAPI',
    'Spring Boot',
    'Go',
    'Next.js',
  ],
  authors: [{ name: 'Shubham Tiwari' }],
  creator: 'Shubham Tiwari',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: SITE_TITLE,
    description:
      'AI multi-agent systems, distributed platforms and 30+ AI builds — open to new roles.',
    siteName: 'Shubham Tiwari Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: 'AI multi-agent systems & distributed platforms — open to new roles.',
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
