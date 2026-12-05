import type { Metadata } from 'next';
import { FoundationView } from '@/components/FoundationView';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Mary Kilena Foundation | Community Trust',
    description:
      'Official Mary Kilena Foundation Trust page supporting ward education bursaries, community health outreach, and women and youth enterprise.',
    path: '/MaryKilenaFoundation',
  });
}

export default function MaryKilenaFoundationPage() {
  return <FoundationView />;
}
