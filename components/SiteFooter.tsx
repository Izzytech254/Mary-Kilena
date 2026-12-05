'use client';

import Link from 'next/link';
import { ArrowRight, Facebook, Globe, ImagePlus, Mail, Phone } from 'lucide-react';
import {
  ALL_PHOTO_SLOTS,
  NEWS_POSTS,
  SITE_PROFILE,
  getPhotoSlot,
} from '@/lib/site-data';
import { usePhotoStore } from '@/lib/photo-store';
import { useFacebookUrl } from '@/hooks/use-facebook-url';

const FOOTER_GALLERY_PREVIEW_SLOTS = [
  'foundation-gal-03',
  'foundation-gal-01',
  'foundation-gal-02',
  'foundation-gal-04',
  'gallery-01',
  'gallery-03',
  'gallery-05',
  'gallery-09',
];

export function SiteFooter() {
  const { photos, uploadedCount, setManagerOpen } = usePhotoStore();
  const { facebookUrl } = useFacebookUrl();

  return (
    <footer className="bg-[#212121] text-[#a5a5a5]">
      {/* Main 3-Column Footer matching musaliamudavadi.com */}
      <div className="mx-auto max-w-[1170px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Col 1: About Hon. Mary Kilena */}
          <div className="space-y-4">
            <h4 className="font-sans text-lg font-medium text-white">
              About {SITE_PROFILE.fullName}
            </h4>
            <p className="text-sm font-light leading-relaxed text-[#a5a5a5]">
              Hon. Mary Kilena serves as Member of County Assembly (MCA),
              championing accountable county legislation, resilient ward
              infrastructure, and community empowerment through the Mary Kilena
              Foundation.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#71B850] hover:text-[#ee3036] transition-colors"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setManagerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#ee3036] hover:bg-[#ee3036]"
              >
                <ImagePlus className="h-3.5 w-3.5 text-[#71B850]" />
                <span className="tabular-nums">
                  Manage Site Photos ({uploadedCount}/{ALL_PHOTO_SLOTS.length})
                </span>
              </button>
            </div>
          </div>

          {/* Col 2: Recent News */}
          <div className="space-y-4">
            <h4 className="font-sans text-lg font-medium text-white">
              Recent News
            </h4>
            <ul className="space-y-4">
              {NEWS_POSTS.slice(0, 3).map((post) => (
                <li key={post.id} className="space-y-1">
                  <Link
                    href="/news"
                    className="block text-sm font-medium leading-snug text-white/90 hover:text-[#71B850] transition-colors"
                  >
                    {post.title}
                  </Link>
                  <p className="text-xs text-[#74757f] tabular-nums">
                    {post.category} · {post.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: My Photo Gallery (4-col mini grid matching Mudavadi footer) */}
          <div className="space-y-4">
            <h4 className="font-sans text-lg font-medium text-white">
              My Photo Gallery
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {FOOTER_GALLERY_PREVIEW_SLOTS.map((slotId) => {
                const uploaded = photos[slotId];
                const slotMeta = getPhotoSlot(slotId);
                const thumbSrc = uploaded?.dataUrl ?? slotMeta?.defaultImage;
                return (
                  <Link
                    key={slotId}
                    href="/gallery"
                    className="group relative aspect-square overflow-hidden rounded-[2px] border border-white/10 bg-[#2A2A2A] flex items-center justify-center"
                    title={uploaded ? uploaded.fileName : slotMeta?.title || 'Blank photo slot'}
                  >
                    {thumbSrc ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={thumbSrc}
                        alt={slotMeta?.title || 'Gallery preview'}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          slotMeta?.objectPosition ?? 'object-center'
                        } transition-transform duration-150 group-hover:scale-105`}
                      />
                    ) : (
                      <ImagePlus className="h-4 w-4 text-white/25 group-hover:text-[#71B850] transition-colors" />
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="pt-1">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#71B850] hover:text-[#ee3036] transition-colors"
              >
                <span>More Photos</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Horizontal Nav & Social Strip */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1170px] flex-col items-center justify-between gap-6 px-6 py-7 md:flex-row">
          <ul className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-wider text-white/80">
            <li>
              <Link href="/" className="hover:text-[#ee3036] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#ee3036] transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/agenda" className="hover:text-[#ee3036] transition-colors">
                Agenda
              </Link>
            </li>
            <li>
              <Link href="/foundation" className="hover:text-[#ee3036] transition-colors">
                Foundation
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-[#ee3036] transition-colors">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:text-[#ee3036] transition-colors">
                News
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#ee3036] transition-colors">
                Contacts
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-4 text-white/70">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Hon. Mary Kilena on Facebook"
              className="hover:text-[#ee3036] transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              aria-label="Call Ward Office"
              className="hover:text-[#ee3036] transition-colors"
            >
              <Phone className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              aria-label="Email Ward Office"
              className="hover:text-[#ee3036] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </Link>
            <Link
              href="/foundation"
              aria-label="Mary Kilena Foundation"
              className="hover:text-[#ee3036] transition-colors"
            >
              <Globe className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Rights Row */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1170px] flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-white/50 sm:flex-row">
          <Link href="/" className="font-sans text-lg font-bold text-white">
            {SITE_PROFILE.fullName}
          </Link>
          <p>
            © {new Date().getFullYear()} {SITE_PROFILE.fullName} · All Rights
            Reserved ·{' '}
            <Link href="/contact" className="hover:text-white transition-colors">
              Ward Office &amp; Foundation
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
