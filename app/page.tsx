import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/' });
}

export default function HomePage() {
  return <HomeClient />;
}
