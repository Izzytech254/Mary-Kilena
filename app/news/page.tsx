import type { Metadata } from 'next';
import { NewsClient } from '@/components/NewsClient';

export const metadata: Metadata = {
  title: 'News & Speeches | Hon. Mary Kilena (MCA)',
  description:
    'Press statements, County Assembly remarks, and Mary Kilena Foundation community dispatches.',
};

export default function NewsPage() {
  return <NewsClient />;
}
