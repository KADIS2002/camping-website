import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader, SiteFooter } from '@/components/site';
import { CartProvider } from '@/components/cart';
import { BRAND_NAME } from '@/lib/brand';
import { ToastProvider } from '@/components/toast';

export const metadata: Metadata = {
  title: BRAND_NAME,
  description: 'Thoughtfully designed outdoor equipment for long miles, quiet camps, and the wild beyond.',
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ToastProvider><CartProvider><SiteHeader />{children}<SiteFooter /></CartProvider></ToastProvider></body></html>;
}
