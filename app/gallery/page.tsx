import type { Metadata } from 'next';
import { GalleryClient } from '@/components/GalleryClient';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Media & Photo Gallery | Hon. Mary Kilena',
    description:
      'Browse community outreach events, County Assembly sessions, and Mary Kilena Foundation programs in our official ward photo archive.',
    path: '/gallery',
  });
}

export default function GalleryPage() {
  return <GalleryClient />;
}
