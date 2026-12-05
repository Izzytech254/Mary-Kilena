'use client';

import { useRef, useState } from 'react';
import { Expand, ImagePlus, RefreshCw, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  getPhotoSlot,
} from '@/lib/site-data';
import { usePhotoStore } from '@/lib/photo-store';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';

export function GalleryClient() {
  const { photos, uploadPhoto, setManagerOpen, uploadedCount } = usePhotoStore();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [replaceSlotId, setReplaceSlotId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [lightbox, setLightbox] = useState<{
    dataUrl: string;
    title: string;
    caption?: string;
  } | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white">
      <BreadcrumbBanner
        subtitle="Gallery"
        title="Photo Gallery"
        breadcrumbLabel="Photo Gallery"
        bgSlotId="gallery-banner-bg"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        aria-label="Upload custom gallery photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && replaceSlotId) {
            void uploadPhoto(replaceSlotId, file);
          }
          e.target.value = '';
        }}
      />

      {/* Horizontal Underline Filter Tabs matching Screenshot 7 */}
      <section className="bg-white pt-10">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E8E9EE]">
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-7"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`-mb-px border-b-2 pb-3.5 font-sans text-sm font-light transition-colors whitespace-nowrap shrink-0 sm:text-base ${
                      isActive
                        ? 'border-[#71B850] text-[#29293A]'
                        : 'border-transparent text-[#74757f] hover:text-[#29293A]'
                    }`}
                  >
                    {category === 'All' ? 'All Types' : category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="inline-flex items-center gap-1.5 pb-3.5 text-xs font-medium text-[#71B850] transition-colors hover:text-[#ee3036] whitespace-nowrap shrink-0"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span className="tabular-nums">
                Manage Photos ({uploadedCount})
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Flush Gapless Borderless 3-Column Photo Grid matching Screenshot 8 */}
      <section className="bg-white py-12 pb-20">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const stored = photos[item.slotId];
              const slotMeta = getPhotoSlot(item.slotId);
              const imgSrc = stored?.dataUrl ?? slotMeta?.defaultImage;

              return (
                <div
                  key={item.slotId}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-[#212121]"
                >
                  {imgSrc ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgSrc}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setLightbox({
                            dataUrl: imgSrc,
                            title: item.title,
                            caption: item.caption,
                          })
                        }
                        className={`h-full w-full cursor-pointer object-cover ${
                          slotMeta?.objectPosition ?? 'object-center'
                        } transition-transform duration-300 group-hover:scale-105`}
                      />

                      {/* Mudavadi-style hover dark overlay with white caption (Screenshot 8 card 3) */}
                      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-black/15 p-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <p className="font-sans text-base font-light leading-snug text-white">
                          {item.caption}
                        </p>
                        <p className="mt-2 font-sans text-xs font-normal text-white/80">
                          {item.category}
                        </p>
                      </div>

                      {/* Subtle top-right hover tools */}
                      <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-within:opacity-100">
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              dataUrl: imgSrc,
                              title: item.title,
                              caption: item.caption,
                            })
                          }
                          aria-label={`View ${item.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded bg-black/65 text-white transition-colors hover:bg-[#71B850]"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReplaceSlotId(item.slotId);
                            fileInputRef.current?.click();
                          }}
                          aria-label={`Replace ${item.title}`}
                          className="inline-flex h-8 items-center gap-1 rounded bg-black/65 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-[#ee3036]"
                        >
                          <RefreshCw className="h-3 w-3" />
                          <span>Replace</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setReplaceSlotId(item.slotId);
                        fileInputRef.current?.click();
                      }}
                      className="flex h-full w-full flex-col items-center justify-center bg-[#F7F7F7] p-6 text-center text-[#74757f] transition-colors hover:bg-[#EFEFEF]"
                    >
                      <ImagePlus className="h-6 w-6 text-[#71B850]" />
                      <span className="mt-2 text-xs font-medium text-[#29293A]">
                        {item.title}
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div className="relative w-full max-w-4xl rounded bg-white p-4 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-6 top-6 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#29293A] shadow hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden bg-[#212121]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.dataUrl}
                alt={lightbox.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="mt-3 px-1">
              <p className="font-sans text-lg font-medium text-[#29293A]">
                {lightbox.title}
              </p>
              {lightbox.caption && (
                <p className="mt-0.5 text-xs text-[#74757f]">{lightbox.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
