import type { Metadata } from 'next';
import { NewsClient } from '@/components/NewsClient';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'News & Speeches | Hon. Mary Kilena (MCA)',
    description:
      'Read official press statements, County Assembly remarks, and community development dispatches from the office of Hon. Mary Kilena.',
    path: '/news',
  });
}

export default function NewsPage() {
  return <NewsClient />;
}
