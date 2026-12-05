import type { Metadata } from 'next';
import { FoundationView } from '@/components/FoundationView';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Mary Kilena Foundation | Community Trust',
    description:
      'Discover the Mary Kilena Foundation Trust supporting education bursaries, community healthcare outreach, and women and youth empowerment.',
    path: '/foundation',
  });
}

export default function FoundationPage() {
  return <FoundationView />;
}
