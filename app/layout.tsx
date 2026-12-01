import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader, SiteFooter } from '@/components/site';
import { CartProvider } from '@/components/cart';

export const metadata: Metadata = {
  title: 'KDJAH Expedition — Gear for the wild untold',
  description: 'Architectural outdoor equipment crafted for technical serenity and alpine endurance.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider><SiteHeader />{children}<SiteFooter /></CartProvider></body></html>;
}
