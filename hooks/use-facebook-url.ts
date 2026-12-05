'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { SITE_PROFILE } from '@/lib/site-data';

const FB_STORAGE_KEY = 'marykilena_facebook_url';
const YT_STORAGE_KEY = 'marykilena_youtube_url';
const CHANGE_EVENT = 'marykilena-social-url-change';

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const onChange = () => callback();
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getFbSnapshot(): string {
  if (typeof window === 'undefined') return SITE_PROFILE.facebookUrl;
  try {
    const saved = window.localStorage.getItem(FB_STORAGE_KEY);
    return saved && saved.trim() ? saved : SITE_PROFILE.facebookUrl;
  } catch {
    return SITE_PROFILE.facebookUrl;
  }
}

function getFbServerSnapshot(): string {
  return SITE_PROFILE.facebookUrl;
}

function getYtSnapshot(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(YT_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function getYtServerSnapshot(): string {
  return '';
}

export function isDirectFacebookPageUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const isFbHost =
      host === 'facebook.com' ||
      host.endsWith('.facebook.com') ||
      host === 'fb.com' ||
      host.endsWith('.fb.com');
    if (!isFbHost) return false;
    const path = parsed.pathname.toLowerCase();
    if (!path || path === '/' || path.startsWith('/search')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function normalizeFacebookUrl(raw: string): {
  url?: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: 'Please paste a valid Facebook Page URL.' };
  }
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase();
    const isFbHost =
      host === 'facebook.com' ||
      host.endsWith('.facebook.com') ||
      host === 'fb.com' ||
      host.endsWith('.fb.com');

    if (!isFbHost) {
      return {
        error: 'Please enter a valid facebook.com or fb.com page link.',
      };
    }

    return { url: parsed.toString() };
  } catch {
    return {
      error: 'Could not read that URL. Example: https://www.facebook.com/MaryKilenaRisie',
    };
  }
}

export function parseYouTubeEmbedUrl(raw: string): {
  embedUrl?: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: 'Please paste a YouTube video link.' };
  }
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = parsed.pathname.replace(/^\//, '').split('/')[0] ?? '';
    } else if (
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtube-nocookie.com' ||
      host.endsWith('.youtube-nocookie.com')
    ) {
      if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.replace('/embed/', '').split('/')[0] ?? '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.replace('/shorts/', '').split('/')[0] ?? '';
      } else if (parsed.pathname.startsWith('/live/')) {
        videoId = parsed.pathname.replace('/live/', '').split('/')[0] ?? '';
      } else {
        videoId = parsed.searchParams.get('v') ?? '';
      }
    } else {
      return { error: 'Please enter a valid youtube.com or youtu.be video link.' };
    }

    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return { error: 'Could not find a YouTube video ID in that link.' };
    }

    return { embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0` };
  } catch {
    return { error: 'Invalid YouTube URL format.' };
  }
}

export function buildFacebookEmbedUrl(pageUrl: string): string {
  const params = new URLSearchParams({
    href: pageUrl,
    tabs: 'timeline',
    width: '500',
    height: '420',
    small_header: 'false',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'true',
  });
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
}

export function useFacebookUrl() {
  const facebookUrl = useSyncExternalStore(
    subscribe,
    getFbSnapshot,
    getFbServerSnapshot
  );

  const youtubeEmbedUrl = useSyncExternalStore(
    subscribe,
    getYtSnapshot,
    getYtServerSnapshot
  );

  const isCustomUrl = facebookUrl !== SITE_PROFILE.facebookUrl;
  const hasDirectPageEmbed = isDirectFacebookPageUrl(facebookUrl);

  const saveFacebookUrl = useCallback((raw: string) => {
    const result = normalizeFacebookUrl(raw);
    if (!result.url) {
      return { ok: false as const, error: result.error ?? 'Invalid URL' };
    }
    try {
      window.localStorage.setItem(FB_STORAGE_KEY, result.url);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage quota errors
    }
    return { ok: true as const, url: result.url };
  }, []);

  const resetFacebookUrl = useCallback(() => {
    try {
      window.localStorage.removeItem(FB_STORAGE_KEY);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveYoutubeUrl = useCallback((raw: string) => {
    const result = parseYouTubeEmbedUrl(raw);
    if (!result.embedUrl) {
      return { ok: false as const, error: result.error ?? 'Invalid YouTube URL' };
    }
    try {
      window.localStorage.setItem(YT_STORAGE_KEY, result.embedUrl);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
    return { ok: true as const, embedUrl: result.embedUrl };
  }, []);

  const resetYoutubeUrl = useCallback(() => {
    try {
      window.localStorage.removeItem(YT_STORAGE_KEY);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    facebookUrl,
    youtubeEmbedUrl,
    isCustomUrl,
    hasDirectPageEmbed,
    saveFacebookUrl,
    resetFacebookUrl,
    saveYoutubeUrl,
    resetYoutubeUrl,
  };
}
