'use client';

import React, { useRef, useState } from 'react';
import { ImagePlus, RefreshCw, Trash2, Expand } from 'lucide-react';
import { usePhotoStore } from '@/lib/photo-store';
import { getPhotoSlot } from '@/lib/site-data';

interface UploadableMediaFrameProps {
  slotId: string;
  title: string;
  caption?: string;
  aspectRatio?: '16:9' | '4:3' | '3:4' | '1:1';
  fillParent?: boolean;
  showCaption?: boolean;
  compact?: boolean;
  borderless?: boolean;
  roundedClass?: string;
  onInspectPhoto?: (dataUrl: string, title: string, caption?: string) => void;
  className?: string;
}

const ASPECT_CLASS: Record<NonNullable<UploadableMediaFrameProps['aspectRatio']>, string> = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '3:4': 'aspect-[3/4]',
  '1:1': 'aspect-square',
};

export function UploadableMediaFrame({
  slotId,
  title,
  caption,
  aspectRatio = '4:3',
  fillParent = false,
  showCaption = true,
  compact = false,
  borderless = false,
  roundedClass,
  onInspectPhoto,
  className = '',
}: UploadableMediaFrameProps) {
  const { photos, uploadPhoto, removePhoto } = usePhotoStore();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const stored = photos[slotId];
  const slotMeta = getPhotoSlot(slotId);
  const activeSrc = stored?.dataUrl ?? slotMeta?.defaultImage;

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      await uploadPhoto(slotId, file);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load the selected image.'
      );
    }
  };

  const triggerPicker = () => {
    inputRef.current?.click();
  };

  const containerSizeClass = fillParent
    ? 'h-full min-h-[340px] w-full'
    : ASPECT_CLASS[aspectRatio];

  return (
    <figure className={`flex flex-col ${fillParent ? 'h-full' : ''} ${className}`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="sr-only"
        aria-label={`Upload image for ${title}`}
        onChange={(e) => {
          const file = e.target.files?.[0];
          void handleFile(file);
          e.target.value = '';
        }}
      />

      {activeSrc ? (
        <div
          className={`group relative overflow-hidden ${
            roundedClass ?? (borderless ? 'rounded-none' : 'rounded-[4px]')
          } ${
            borderless ? 'bg-transparent' : 'border border-[#E8E9EE] bg-stone-100'
          } ${containerSizeClass}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeSrc}
            alt={caption || slotMeta?.caption || title}
            referrerPolicy="no-referrer"
            onClick={() =>
              onInspectPhoto?.(activeSrc, title, caption || slotMeta?.caption)
            }
            className={`h-full w-full object-cover ${
              slotMeta?.objectPosition ?? 'object-center'
            } transition-transform duration-200 group-hover:scale-[1.03] ${
              onInspectPhoto ? 'cursor-pointer' : ''
            }`}
          />

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-2.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-within:opacity-100">
            {!compact && (
              <span className="truncate text-xs font-medium text-white/95">
                {stored ? stored.fileName : title}
              </span>
            )}
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              {onInspectPhoto && (
                <button
                  type="button"
                  onClick={() =>
                    onInspectPhoto(activeSrc, title, caption || slotMeta?.caption)
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded bg-white/95 text-[#29293A] transition-colors hover:bg-white"
                  title="View larger"
                  aria-label={`Inspect ${title}`}
                >
                  <Expand className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={triggerPicker}
                className="inline-flex h-8 items-center gap-1 rounded bg-white/95 px-2.5 text-xs font-medium text-[#29293A] transition-colors hover:bg-white"
                aria-label={`Replace ${title}`}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {!compact && <span>{stored ? 'Replace' : 'Upload Own'}</span>}
              </button>
              {stored && (
                <button
                  type="button"
                  onClick={() => void removePhoto(slotId)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded bg-white/95 text-red-700 transition-colors hover:bg-white"
                  title={slotMeta?.defaultImage ? 'Revert to default photo' : 'Remove photo'}
                  aria-label={`Remove custom ${title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={triggerPicker}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const dropped = e.dataTransfer.files?.[0];
            void handleFile(dropped);
          }}
          className={`group relative flex w-full flex-col items-center justify-center rounded-[4px] border border-dashed text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#71B850] ${containerSizeClass} ${
            compact ? 'p-3' : 'px-6 py-8'
          } ${
            isDragging
              ? 'border-[#71B850] bg-[#71B850]/10'
              : 'border-stone-300 bg-[#F7F7F7] hover:border-[#71B850] hover:bg-[#F0F4EE]'
          }`}
        >
          <div
            className={`flex items-center justify-center rounded-full border border-stone-300 bg-white text-[#71B850] transition-transform duration-150 group-hover:scale-105 ${
              compact ? 'h-9 w-9' : 'h-12 w-12'
            }`}
          >
            <ImagePlus className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
          </div>
          {!compact ? (
            <>
              <p className="mt-3.5 font-sans text-base font-medium text-[#29293A]">
                {title}
              </p>
              <p className="mt-1 text-xs text-[#74757f]">
                Blank photo frame ({aspectRatio}) · Click or drag image
              </p>
              <span className="mt-3.5 inline-flex items-center rounded-[4px] border border-[#71B850] bg-white px-3.5 py-1.5 text-xs font-medium text-[#71B850] transition-colors group-hover:bg-[#ee3036] group-hover:border-[#ee3036] group-hover:text-white">
                Upload Photo
              </span>
            </>
          ) : (
            <span className="mt-2 text-[11px] font-medium text-[#74757f] group-hover:text-[#29293A]">
              Upload
            </span>
          )}
        </button>
      )}

      {error && (
        <p className="mt-2 text-xs text-red-700" role="alert">
          {error}
        </p>
      )}

      {showCaption && caption && (
        <figcaption className="mt-2 font-sans text-xs italic text-[#74757f]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
