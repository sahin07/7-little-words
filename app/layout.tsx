import type { Metadata } from 'next';
import { Fraunces, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GoogleTagManager from '@/components/GoogleTagManager';
import JsonLd from '@/components/JsonLd';
import { buildCanonical, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { getAllClues } from '@/lib/data';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const DEFAULT_OG_IMAGE = {
  url: `${buildCanonical('/').replace(/\/$/, '')}/images/7-little-words-social.jpg`,
  width: 1200,
  height: 630,
  alt: '7 Little Words answers and clue help on 7LittleWord',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://7littleword.com'),
  title: {
    default: '7 Little Words Answers Today, Clues & Puzzle Help',
    template: '%s | 7LittleWord',
  },
  description:
    'Find 7 Little Words answers today, search tricky clues, explore previous puzzle solutions and read the blog for solving tips.',
  applicationName: '7LittleWord',
  authors: [{ name: '7LittleWord', url: 'https://7littleword.com/about/' }],
  creator: '7LittleWord',
  publisher: '7LittleWord',
  category: 'puzzles',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  alternates: {
    canonical: buildCanonical('/'),
  },
  verification: {
    google: 'Y1Y9xa6X8Walh1vc5yA6nwjA0nh7k1l1Yzpl3rMkDi4',
    other: {
      'msvalidate.01': '000F2005F7BC26EF6FEF83C9524F4B9F',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: '7 Little Words Answers Today, Clues & Puzzle Help',
    description:
      'Find 7 Little Words answers today, search tricky clues, explore previous puzzle solutions and read the blog for solving tips.',
    url: buildCanonical('/'),
    siteName: '7LittleWord',
    locale: 'en_US',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: '7 Little Words Answers Today, Clues & Puzzle Help',
    description:
      'Find 7 Little Words answers today, search tricky clues, explore previous puzzle solutions and read the blog for solving tips.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const quickSearchClues = getAllClues().map((c) => ({
    slug: c.slug,
    clue: c.clue,
    answer: c.answer,
    letterCount: c.letterCount,
    categoryLabel: c.categoryLabel,
    explanation: c.explanation,
    synonyms: c.synonyms,
    alternateAnswers: c.alternateAnswers.map((alt) => ({ answer: alt.answer })),
  }));

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#14201A]"
        suppressHydrationWarning
      >
        <GoogleTagManager />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={organizationJsonLd()} />
        <SiteHeader clues={quickSearchClues} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
