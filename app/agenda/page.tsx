import type { Metadata } from 'next';
import { AgendaClient } from '@/components/AgendaClient';

export const metadata: Metadata = {
  title: 'Ward Agenda | Hon. Mary Kilena (MCA)',
  description:
    'Legislative oversight, county budget priorities, and community development agenda of Hon. Mary Kilena, MCA.',
};

export default function AgendaPage() {
  return <AgendaClient />;
}
