import type { Metadata } from 'next';
import { Work_Sans, Oswald } from 'next/font/google';
import './globals.css';
import { PhotoStoreProvider } from '@/lib/photo-store';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PhotoManagerDrawer } from '@/components/PhotoManagerDrawer';

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-work-sans',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-oswald',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hon. Mary Kilena | MCA & Foundation',
  description:
    'Official political portal and charitable foundation website for Hon. Mary Kilena Risie, Member of County Assembly (MCA).',
  openGraph: {
    title: 'Hon. Mary Kilena | MCA & Foundation',
    description:
      'Official political portal and charitable foundation website for Hon. Mary Kilena Risie, Member of County Assembly (MCA).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hon. Mary Kilena | MCA & Foundation',
    description:
      'Official political portal and charitable foundation website for Hon. Mary Kilena Risie, Member of County Assembly (MCA).',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${workSans.variable} ${oswald.variable}`}>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-white text-[#74757f] font-sans font-light antialiased"
      >
        <PhotoStoreProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <PhotoManagerDrawer />
        </PhotoStoreProvider>
      </body>
    </html>
  );
}
