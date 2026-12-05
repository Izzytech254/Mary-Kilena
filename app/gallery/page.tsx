import type { Metadata } from 'next';
import { GalleryClient } from '@/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Media Gallery | Hon. Mary Kilena (MCA)',
  description:
    'Categorized community outreach, County Assembly, and Mary Kilena Foundation photo archive.',
};

export default function GalleryPage() {
  return <GalleryClient />;
}
