import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://SITE-DOMAIN.com'),
  title: {
    default: 'Hatay Araç Eskort — Güvenilir Firmalar Tek Platformda',
    template: '%s | Hatay Araç Eskort',
  },
  description:
    'Hatay ve çevresinde ağır tonaj, gabari dışı yük ve VIP araç eskort hizmeti veren güvenilir firmaları karşılaştırın, doğrudan iletişime geçin.',
  keywords: [
    'Hatay araç eskort',
    'İskenderun konvoy eskort',
    'Hatay pilot araç',
    'gabari dışı yük eskortu Hatay',
    'ağır tonaj eskort Hatay',
    'VIP araç eskort Hatay',
    'Hatay lojistik eskort',
    'Antakya araç eskort',
  ],
  openGraph: {
    title: 'Hatay Araç Eskort — Güvenilir Firmalar Tek Platformda',
    description: 'Hatay ve çevresinde araç eskort hizmeti veren firmaları bul.',
    url: 'https://SITE-DOMAIN.com',
    siteName: 'Hatay Araç Eskort',
    locale: 'tr_TR',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-[#141419] text-[#F5F5F7] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
