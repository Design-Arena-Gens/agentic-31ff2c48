import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'Gamrod Digital Product Lab',
  description:
    'Curated ideas, positioning angles, and launch tactics to sell digital products successfully on Gamrod.',
  openGraph: {
    title: 'Gamrod Digital Product Lab',
    description:
      'Discover high-potential digital product ideas and launch strategies tailor-made for Gamrod creators.',
    url: 'https://agentic-31ff2c48.vercel.app',
    siteName: 'Gamrod Digital Product Lab',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gamrod Digital Product Lab',
    description:
      'Discover high-potential digital product ideas and launch strategies tailor-made for Gamrod creators.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
