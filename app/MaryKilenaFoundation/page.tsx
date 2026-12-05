import type { Metadata } from 'next';
import { FoundationView } from '@/components/FoundationView';

export const metadata: Metadata = {
  title: 'The Mary Kilena Foundation | Hon. Mary Kilena (MCA)',
  description:
    'Official Mary Kilena Foundation Trust page supporting ward education, community health, and women and youth enterprise.',
};

export default function MaryKilenaFoundationPage() {
  return <FoundationView />;
}
