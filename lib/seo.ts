import type { Metadata } from 'next';
import { headers } from 'next/headers';

export const SITE_NAME = 'Hon. Mary Kilena | MCA & Foundation';

export const DEFAULT_TITLE = 'Hon. Mary Kilena | MCA & Foundation';
export const DEFAULT_DESCRIPTION =
  'Official political portal and foundation website for Hon. Mary Kilena Risie, MCA. Explore her ward agenda, community projects, and news.';

export const SHARE_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.41.57__3__04fab081.jpeg';

export const SHARE_IMAGE_ALT =
  'Hon. Mary Kilena Risie — Member of County Assembly (MCA) & Foundation';

export const SHARE_IMAGE_WIDTH = 720;
export const SHARE_IMAGE_HEIGHT = 404;

const FALLBACK_SITE_ORIGIN =
  'https://ais-pre-aesbvl2pryhtu4t5cyuol5-331807418555.europe-west2.run.app';

function normalizeOrigin(candidate?: string | null): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === 'MY_APP_URL') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    return null;
  }
  return null;
}

export async function resolveSiteOrigin(): Promise<string> {
  try {
    const headerList = await headers();
    const rawHost =
      headerList.get('x-forwarded-host') || headerList.get('host');
    if (rawHost) {
      const host = rawHost.split(',')[0].trim();
      const isLocal =
        host.startsWith('localhost') ||
        host.startsWith('127.0.0.1') ||
        host.startsWith('0.0.0.0');
      if (!isLocal) {
        const rawProto = headerList.get('x-forwarded-proto');
        const proto = rawProto ? rawProto.split(',')[0].trim() : 'https';
        const headerOrigin = normalizeOrigin(`${proto}://${host}`);
        if (headerOrigin) {
          return headerOrigin;
        }
      }
    }
  } catch {
    // Static build contexts do not have request headers; fall back cleanly.
  }

  const envOrigin = normalizeOrigin(process.env.APP_URL);
  if (envOrigin) {
    return envOrigin;
  }

  return FALLBACK_SITE_ORIGIN;
}

export interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
}

export async function buildPageMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
}: PageMetadataOptions = {}): Promise<Metadata> {
  const origin = await resolveSiteOrigin();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = new URL(normalizedPath, origin).toString();
  const shareImageUrl = new URL(SHARE_IMAGE_PATH, origin).toString();

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_KE',
      images: [
        {
          url: shareImageUrl,
          secureUrl: shareImageUrl.startsWith('https://')
            ? shareImageUrl
            : undefined,
          width: SHARE_IMAGE_WIDTH,
          height: SHARE_IMAGE_HEIGHT,
          type: 'image/jpeg',
          alt: SHARE_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: shareImageUrl,
          alt: SHARE_IMAGE_ALT,
        },
      ],
    },
  };
}

export async function buildStructuredDataJson(): Promise<string> {
  const origin = await resolveSiteOrigin();
  const shareImageUrl = new URL(SHARE_IMAGE_PATH, origin).toString();

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: SITE_NAME,
        url: origin,
        description: DEFAULT_DESCRIPTION,
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name: 'Hon. Mary Kilena Risie',
        jobTitle: 'Member of County Assembly (MCA)',
        url: origin,
        image: shareImageUrl,
        description: DEFAULT_DESCRIPTION,
        affiliation: {
          '@type': 'Organization',
          name: 'The Mary Kilena Foundation',
        },
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
