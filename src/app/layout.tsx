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
  metadataBase: new URL('https://hatayesc.com'),
  title: {
    default: 'Hatay VIP Eskort — Güvenilir Eskortlar Tek Platformda',
    template: '%s | Hatay VIP Eskort',
  },
  description:
    'Hatay ve çevresinde Güvenilir Ve Gerçek Eskort, İskenderun , Arsuz , Dörtyol ve Antakya VIP eskort hizmeti veren tek güvenilir firma, doğrudan kızlarla konuşun.',
  keywords: [
    'Hatay eskort',
    'İskenderun eskort',
    'Arsuz eskort',
    'Hatay escort',
    'Dörtyol eskort',
    'VIP eskort Hatay',
    'Hatay gerçek eskort',
    'Antakya eskort',
  ],
  openGraph: {
    title: 'Hatay VIP Eskort — Güvenilir Eskortlar Tek Platformda',
    description: 'Hatay ve çevresinde VIP eskort hizmeti veren kızları bul.',
    url: 'https://hatayesc.com',
    siteName: 'Hatay VIP Eskort',
    locale: 'tr_TR',
    type: 'website',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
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
