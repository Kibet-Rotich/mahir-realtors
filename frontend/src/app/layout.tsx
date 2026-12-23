import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBottomBar from '@/components/layout/MobileBottomBar';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Mahir Realtors — Find Your Perfect Property in Kenya',
    template: '%s | Mahir Realtors',
  },
  description:
    'Kenya\'s trusted property marketplace. Buy, rent, invest in apartments, houses, land, commercial properties and more across all 47 counties.',
  keywords: [
    'Kenya real estate', 'property for sale Kenya', 'apartments Nairobi',
    'land for sale Kenya', 'rental properties Kenya', 'Mahir Realtors',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: 'Mahir Realtors',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Providers>
          <Header />
          <main className="flex-1 pb-14 lg:pb-0">{children}</main>
          <Footer />
          <MobileBottomBar />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
