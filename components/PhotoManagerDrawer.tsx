'use client';

import React, { useRef, useState } from 'react';
import { Check, ImagePlus, Trash2, X } from 'lucide-react';
import { ALL_PHOTO_SLOTS } from '@/lib/site-data';
import { usePhotoStore } from '@/lib/photo-store';

export function PhotoManagerDrawer() {
  const {
    photos,
    isManagerOpen,
    setManagerOpen,
    uploadPhoto,
    removePhoto,
    clearAllPhotos,
    uploadedCount,
  } = usePhotoStore();

  const [activeSlot, setActiveSlot] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isManagerOpen) return null;

  const triggerUploadForSlot = (slotId: string) => {
    setActiveSlot(slotId);
    setErrorMsg(null);
    fileInputRef.current?.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-manager-title"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#E8E9EE] bg-white shadow-xl">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file && activeSlot) {
              try {
                await uploadPhoto(activeSlot, file);
              } catch (err) {
                setErrorMsg(
                  err instanceof Error ? err.message : 'Photo upload failed.'
                );
              }
            }
            e.target.value = '';
          }}
        />

        <div className="flex items-center justify-between border-b border-[#E8E9EE] bg-[#F7F7F7] px-6 py-5">
          <div>
            <h2
              id="photo-manager-title"
              className="font-sans text-xl font-semibold text-[#29293A]"
            >
              Portal Photo Slots
            </h2>
            <p className="mt-0.5 text-xs text-[#74757f] tabular-nums">
              {uploadedCount} of {ALL_PHOTO_SLOTS.length} photo frames populated · Stored locally in browser
            </p>
          </div>
          <button
            type="button"
            onClick={() => setManagerOpen(false)}
            aria-label="Close photo manager"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E8E9EE] bg-white text-[#29293A] hover:bg-stone-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {errorMsg && (
          <div className="border-b border-red-200 bg-red-50 px-6 py-3 text-xs text-red-800">
            {errorMsg}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="divide-y divide-[#E8E9EE]">
            {ALL_PHOTO_SLOTS.map((slot) => {
              const uploaded = photos[slot.slotId];
              return (
                <div
                  key={slot.slotId}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#74757f]">
                      <span>{slot.page}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{slot.aspectRatio}</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#29293A]">
                      {slot.title}
                    </p>
                    {uploaded ? (
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#71B850]">
                        <Check className="h-3 w-3" />
                        <span className="truncate max-w-[200px]">
                          {uploaded.fileName}
                        </span>
                      </p>
                    ) : slot.defaultImage ? (
                      <p className="mt-0.5 text-xs text-[#71B850]">
                        Preloaded photo active
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#74757f]">
                        Blank frame (awaiting upload)
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => triggerUploadForSlot(slot.slotId)}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#71B850] bg-white px-3 py-1.5 text-xs font-semibold text-[#71B850] transition-colors hover:border-[#ee3036] hover:bg-[#ee3036] hover:text-white"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>{uploaded || slot.defaultImage ? 'Replace' : 'Upload'}</span>
                    </button>
                    {uploaded && (
                      <button
                        type="button"
                        onClick={() => void removePhoto(slot.slotId)}
                        aria-label={`Clear ${slot.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E8E9EE] bg-white text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E8E9EE] bg-[#F7F7F7] px-6 py-4">
          {uploadedCount > 0 ? (
            confirmClear ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#29293A]">Clear all uploaded photos?</span>
                <button
                  type="button"
                  onClick={() => {
                    void clearAllPhotos();
                    setConfirmClear(false);
                  }}
                  className="rounded bg-red-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded border border-stone-300 px-3 py-1.5 text-xs font-medium text-[#29293A] hover:bg-stone-100"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-xs font-medium text-red-700 hover:underline"
              >
                Reset All Frames to Blank
              </button>
            )
          ) : (
            <span className="text-xs text-[#74757f]">
              All frames are currently blank.
            </span>
          )}

          <button
            type="button"
            onClick={() => setManagerOpen(false)}
            className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
