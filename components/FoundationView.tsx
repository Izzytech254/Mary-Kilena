'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ImagePlus, X } from 'lucide-react';
import {
  FOUNDATION_DATA,
  FOUNDATION_GALLERY_SLOTS,
  SITE_PROFILE,
} from '@/lib/site-data';
import { usePhotoStore } from '@/lib/photo-store';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';
import { UploadableMediaFrame } from '@/components/UploadableMediaFrame';
import { SectionReveal } from '@/components/SectionReveal';

export function FoundationView() {
  const { setManagerOpen, uploadedCount } = usePhotoStore();
  const [lightbox, setLightbox] = useState<{
    dataUrl: string;
    title: string;
    caption?: string;
  } | null>(null);

  const [formState, setFormState] = useState({
    fullName: '',
    contact: '',
    subLocation: '',
    programArea: 'Education & Bursaries',
    details: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.contact.trim() ||
      !formState.details.trim()
    ) {
      setError('Please complete your full name, phone or email, and inquiry details.');
      return;
    }
    setError(null);
    const refNumber = `MKF-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refNumber);
    setFormState({
      fullName: '',
      contact: '',
      subLocation: '',
      programArea: 'Education & Bursaries',
      details: '',
    });
  };

  return (
    <div className="bg-white">
      {/* 1. Dark Breadcrumb Hero Banner matching musaliamudavadi.com/MudavadiFoundation */}
      <BreadcrumbBanner
        subtitle={FOUNDATION_DATA.breadcrumbSubtitle}
        title={FOUNDATION_DATA.title}
        breadcrumbLabel={FOUNDATION_DATA.breadcrumbLabel}
        bgSlotId="foundation-banner-bg"
      />

      {/* 2. Full-Width Featured Foundation Banner Image (matching M_FOUNDATION OUTLINED slot) */}
      <section className="mx-auto max-w-[1170px] px-6 pt-10">
        <UploadableMediaFrame
          slotId="foundation-hero"
          title="The Mary Kilena Foundation — Featured Banner"
          caption="The Mary Kilena Foundation · Education, Health & Socio-Economic Development"
          aspectRatio="16:9"
          showCaption={false}
          borderless
        />
      </section>

      {/* 3. Message From The Founder (matching MudavadiFoundation prose layout) */}
      <section className="bg-white py-16 lg:py-20">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="max-w-4xl space-y-6">
            <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-4xl">
              Message From The Founder
            </h2>

            <p className="font-sans text-lg font-normal italic leading-relaxed text-[#29293A]">
              {FOUNDATION_DATA.openingQuote}
            </p>

            <div className="space-y-5 text-base font-light leading-[1.75] text-[#74757f]">
              {FOUNDATION_DATA.messageParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 text-sm font-semibold text-[#29293A]">
              <p>{FOUNDATION_DATA.signatureName}</p>
              <p className="font-light text-[#74757f]">
                {FOUNDATION_DATA.signatureRole}
              </p>
            </div>
          </div>

          {/* Focus Areas Summary Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E8E9EE] pt-10 md:grid-cols-3">
            {FOUNDATION_DATA.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-[4px] border border-[#E8E9EE] bg-[#F7F7F7] p-6"
              >
                <p className="font-display text-xs font-normal uppercase tracking-[0.16em] text-[#71B850] tabular-nums">
                  {pillar.index} · Focus Area
                </p>
                <h3 className="mt-1.5 font-sans text-xl font-medium text-[#29293A]">
                  {pillar.name}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#74757f]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 4. 4-Column Foundation Photo Gallery Mosaic (matching 12-tile MudavadiFoundation gallery) */}
      <section className="border-t border-[#E8E9EE] bg-white py-14">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-sans text-2xl font-bold text-[#29293A]">
                Foundation Photo Gallery
              </h3>
              <p className="mt-1 text-sm font-light text-[#74757f]">
                Upload Foundation outreach, bursary, health camp, and community photos directly into any frame below.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#71B850] bg-white px-4 py-2 text-xs font-medium text-[#71B850] transition-colors hover:border-[#ee3036] hover:bg-[#ee3036] hover:text-white whitespace-nowrap shrink-0"
            >
              <ImagePlus className="h-4 w-4" />
              <span className="tabular-nums">
                Manage All Photo Slots ({uploadedCount} uploaded)
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4">
            {FOUNDATION_GALLERY_SLOTS.map((slot) => (
              <UploadableMediaFrame
                key={slot.slotId}
                slotId={slot.slotId}
                title={slot.title}
                caption={slot.caption}
                aspectRatio="1:1"
                showCaption={false}
                compact
                borderless
                onInspectPhoto={(dataUrl, title, caption) =>
                  setLightbox({ dataUrl, title, caption })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Foundation Support & Partnership Inquiry Desk */}
      <section className="border-t border-[#E8E9EE] bg-[#F7F7F7] py-16">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="mx-auto max-w-3xl rounded-[4px] border border-[#E8E9EE] bg-white p-8 sm:p-10">
            <div className="space-y-2">
              <p className="font-display text-xs font-normal uppercase tracking-[0.2em] text-[#71B850]">
                Partner or Apply for Support
              </p>
              <h2 className="font-sans text-3xl font-light text-[#29293A]">
                Foundation Support &amp; <span className="font-semibold">Partnership Inquiry</span>
              </h2>
              <p className="text-sm font-light leading-relaxed text-[#74757f]">
                Submit a student bursary inquiry, women or youth group mentorship
                request, or community healthcare partnership proposal directly to the
                Mary Kilena Foundation secretariat.
              </p>
            </div>

            {submittedRef ? (
              <div className="mt-8 rounded border border-[#71B850]/40 bg-[#71B850]/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#71B850] shrink-0" />
                  <div className="space-y-2">
                    <h3 className="font-sans text-lg font-semibold text-[#29293A]">
                      Foundation Inquiry Logged
                    </h3>
                    <p className="text-sm font-light text-[#74757f]">
                      Reference{' '}
                      <span className="font-semibold text-[#29293A] tabular-nums">
                        {submittedRef}
                      </span>{' '}
                      has been recorded for review. You may also reach the
                      Foundation desk at {SITE_PROFILE.foundationEmail}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="mt-2 inline-flex items-center rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mkf-name"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Full Name or Group Name *
                    </label>
                    <input
                      id="mkf-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, fullName: e.target.value }))
                      }
                      placeholder="Your name or group name"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#29293A] focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="mkf-contact"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Phone Number or Email *
                    </label>
                    <input
                      id="mkf-contact"
                      type="text"
                      value={formState.contact}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, contact: e.target.value }))
                      }
                      placeholder="+254 7XX XXX XXX or email"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#29293A] focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mkf-sublocation"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Sub-Location / Village
                    </label>
                    <input
                      id="mkf-sublocation"
                      type="text"
                      value={formState.subLocation}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          subLocation: e.target.value,
                        }))
                      }
                      placeholder="Enter your local area"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#29293A] focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="mkf-program"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Foundation Focus Area
                    </label>
                    <select
                      id="mkf-program"
                      value={formState.programArea}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          programArea: e.target.value,
                        }))
                      }
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#29293A] focus:border-[#71B850] focus:bg-white focus:outline-none"
                    >
                      {FOUNDATION_DATA.pillars.map((pillar) => (
                        <option key={pillar.index} value={pillar.name}>
                          {pillar.name}
                        </option>
                      ))}
                      <option value="Donor & Institutional Partnership">
                        Donor &amp; Institutional Partnership
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="mkf-details"
                    className="block text-xs font-semibold text-[#29293A]"
                  >
                    Request or Partnership Details *
                  </label>
                  <textarea
                    id="mkf-details"
                    rows={4}
                    value={formState.details}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, details: e.target.value }))
                    }
                    placeholder="Share student school/TVET details, group registration status, or community outreach partnership details."
                    className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm text-[#29293A] focus:border-[#71B850] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#71B850] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-150 hover:bg-[#ee3036]"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </SectionReveal>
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
            <div className="overflow-hidden rounded bg-[#212121]">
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
