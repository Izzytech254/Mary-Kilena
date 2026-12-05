import type { Metadata } from 'next';
import { FoundationView } from '@/components/FoundationView';

export const metadata: Metadata = {
  title: 'The Mary Kilena Foundation | Hon. Mary Kilena (MCA)',
  description:
    'Community development trust founded by Hon. Mary Kilena supporting education bursaries, healthcare outreach, and socio-economic empowerment.',
};

export default function FoundationPage() {
  return <FoundationView />;
}
