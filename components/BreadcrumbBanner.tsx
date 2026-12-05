'use client';

import Link from 'next/link';
import { ChevronRight, ImagePlus } from 'lucide-react';
import { useRef } from 'react';
import { usePhotoStore } from '@/lib/photo-store';
import { getPhotoSlot } from '@/lib/site-data';

interface BreadcrumbBannerProps {
  subtitle: string;
  title: string;
  breadcrumbLabel: string;
  bgSlotId?: string;
}

export function BreadcrumbBanner({
  subtitle,
  title,
  breadcrumbLabel,
  bgSlotId,
}: BreadcrumbBannerProps) {
  const { photos, uploadPhoto } = usePhotoStore();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bgPhoto = bgSlotId ? photos[bgSlotId] : undefined;
  const bgMeta = bgSlotId ? getPhotoSlot(bgSlotId) : undefined;
  const bgSrc = bgPhoto?.dataUrl ?? bgMeta?.defaultImage;

  return (
    <section className="group relative flex min-h-[280px] lg:min-h-[340px] items-stretch overflow-hidden bg-[#212121] text-white">
      {/* Right-aligned banner photo matching Mudavadi split Breadcrumbs */}
      {bgSrc && (
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bgSrc}
            alt={title}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${
              bgMeta?.objectPosition ?? 'object-center'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#212121] via-[#212121]/80 md:via-[#212121]/45 to-transparent" />
          <div className="absolute inset-0 bg-[#212121]/45 md:hidden" />
        </div>
      )}

      {bgSlotId && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            aria-label={`Upload banner background for ${title}`}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                void uploadPhoto(bgSlotId, file);
              }
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#ee3036] hover:border-[#ee3036]"
          >
            <ImagePlus className="h-3.5 w-3.5 text-[#71B850]" />
            <span>{bgSrc ? 'Change Banner Photo' : 'Upload Banner Photo'}</span>
          </button>
        </>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1170px] flex-col justify-between gap-12 px-6 py-12 lg:py-16">
        <div className="max-w-xl space-y-3 pt-4">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-white/40" aria-hidden="true" />
            <h6 className="font-display text-xs font-normal uppercase tracking-[0.22em] text-[#a5a5a5]">
              {subtitle}
            </h6>
          </div>
          <h1 className="font-sans text-4xl font-light tracking-normal text-white sm:text-5xl lg:text-[48px] lg:leading-[1.18]">
            {title}
          </h1>
        </div>

        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-3 text-sm font-light text-[#a5a5a5]">
            <li>
              <Link href="/" className="hover:text-[#ee3036] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#74757f]" />
            </li>
            <li className="text-white/90">{breadcrumbLabel}</li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
