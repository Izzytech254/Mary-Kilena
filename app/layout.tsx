import type { Metadata } from 'next';
import { Work_Sans, Oswald } from 'next/font/google';
import './globals.css';
import { PhotoStoreProvider } from '@/lib/photo-store';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PhotoManagerDrawer } from '@/components/PhotoManagerDrawer';
import { buildPageMetadata, buildStructuredDataJson } from '@/lib/seo';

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

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/' });
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredDataJson = await buildStructuredDataJson();

  return (
    <html lang="en" className={`${workSans.variable} ${oswald.variable}`}>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-white text-[#74757f] font-sans font-light antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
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
