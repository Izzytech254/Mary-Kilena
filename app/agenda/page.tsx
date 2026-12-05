import type { Metadata } from 'next';
import { AgendaClient } from '@/components/AgendaClient';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Ward Development Agenda | Hon. Mary Kilena',
    description:
      "Explore Hon. Mary Kilena's legislative oversight, county budget priorities, and grassroots ward development agenda for local families.",
    path: '/agenda',
  });
}

export default function AgendaPage() {
  return <AgendaClient />;
}
