import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'Get in Touch | Hon. Mary Kilena (MCA)',
  description:
    'Contact the Ward Constituency Office of Hon. Mary Kilena (MCA) and the Mary Kilena Foundation secretariat.',
};

export default function ContactPage() {
  return <ContactClient />;
}
