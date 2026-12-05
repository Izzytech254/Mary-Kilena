import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Contact Office | Hon. Mary Kilena (MCA)',
    description:
      'Get in touch with the Ward Constituency Office of Hon. Mary Kilena (MCA) and the Mary Kilena Foundation secretariat for enquiries.',
    path: '/contact',
  });
}

export default function ContactPage() {
  return <ContactClient />;
}
