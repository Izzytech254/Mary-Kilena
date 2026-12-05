'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Facebook,
  ImagePlus,
  Link2,
  Mail,
  MapPin,
  Phone,
  Play,
  RotateCcw,
  Video,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AGENDA_PILLARS,
  HERO_SLIDES,
  KILENA_PHOTOS,
  NEWS_POSTS,
  NewsPost,
  SITE_PROFILE,
  getPhotoSlot,
} from '@/lib/site-data';
import { UploadableMediaFrame } from '@/components/UploadableMediaFrame';
import { SectionReveal } from '@/components/SectionReveal';
import { usePhotoStore } from '@/lib/photo-store';
import {
  buildFacebookEmbedUrl,
  useFacebookUrl,
} from '@/hooks/use-facebook-url';

export function HomeClient() {
  const { photos, uploadPhoto } = usePhotoStore();
  const {
    facebookUrl,
    youtubeEmbedUrl,
    isCustomUrl,
    hasDirectPageEmbed,
    saveFacebookUrl,
    resetFacebookUrl,
    saveYoutubeUrl,
    resetYoutubeUrl,
  } = useFacebookUrl();

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);
  const [showDispatchesFeed, setShowDispatchesFeed] = useState(false);

  const [isEditingFb, setIsEditingFb] = useState(false);
  const [fbDraft, setFbDraft] = useState('');
  const [fbError, setFbError] = useState<string | null>(null);

  const [isEditingYt, setIsEditingYt] = useState(false);
  const [ytDraft, setYtDraft] = useState('');
  const [ytError, setYtError] = useState<string | null>(null);

  const heroInputRef = useRef<HTMLInputElement | null>(null);
  const foundationBgInputRef = useRef<HTMLInputElement | null>(null);
  const socialThumbInputRef = useRef<HTMLInputElement | null>(null);
  const prefersReduced = useReducedMotion();

  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactTicket, setContactTicket] = useState<string | null>(null);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const activeSlide = HERO_SLIDES[slideIndex];
  const activeSlideMeta = getPhotoSlot(activeSlide.slotId);
  const activeSlidePhoto = photos[activeSlide.slotId];
  const activeSlideSrc =
    activeSlidePhoto?.dataUrl ?? activeSlideMeta?.defaultImage;
  const activeSlidePos = activeSlideMeta?.objectPosition ?? 'object-top';
  const foundationBgPhoto = photos['home-foundation-feature'];
  const foundationBgSrc =
    foundationBgPhoto?.dataUrl ??
    getPhotoSlot('home-foundation-feature')?.defaultImage;
  const socialThumbPhoto = photos['social-video-thumb'];
  const socialThumbSrc =
    socialThumbPhoto?.dataUrl ??
    getPhotoSlot('social-video-thumb')?.defaultImage;

  const handleHomeContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !contactForm.firstName.trim() ||
      !contactForm.email.trim() ||
      !contactForm.message.trim()
    ) {
      setContactError('Please enter your first name, email, and message.');
      return;
    }
    setContactError(null);
    setContactTicket(
      `MSG-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`
    );
    setContactForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const handleSaveFbUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveFacebookUrl(fbDraft);
    if (!res.ok) {
      setFbError(res.error);
      return;
    }
    setFbError(null);
    setIsEditingFb(false);
  };

  const handleSaveYtUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveYoutubeUrl(ytDraft);
    if (!res.ok) {
      setYtError(res.error);
      return;
    }
    setYtError(null);
    setIsEditingYt(false);
  };

  return (
    <>
      {/* 1. Full-Width Hero Statement Slider matching Mudavadi Screenshots 1 & 2 */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="group relative flex min-h-[480px] lg:min-h-[40.41667vw] items-center overflow-hidden bg-[#181818] text-white"
      >
        {activeSlideSrc && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%]">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeSlide.slotId}-${activeSlideSrc.slice(0, 48)}`}
                src={activeSlideSrc}
                alt={`${SITE_PROFILE.campaignName} — Slide ${slideIndex + 1}`}
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0.45 }}
                transition={{ duration: 0.2 }}
                className={`h-full w-full object-cover ${activeSlidePos}`}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-[#181818] via-[#181818]/75 to-transparent lg:via-[#181818]/25 lg:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818]/70 via-transparent to-[#181818]/25 lg:hidden" />
          </div>
        )}

        <input
          ref={heroInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          aria-label={`Upload custom background for hero slide ${slideIndex + 1}`}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadPhoto(activeSlide.slotId, file);
            e.target.value = '';
          }}
        />

        {/* Hover-only hero photo replacement trigger */}
        <button
          type="button"
          onClick={() => heroInputRef.current?.click()}
          className="absolute right-6 top-6 z-20 inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#ee3036] hover:bg-[#ee3036]"
        >
          <ImagePlus className="h-3.5 w-3.5 text-[#71B850]" />
          <span>
            {activeSlidePhoto
              ? `Replace Slide ${slideIndex + 1} Photo`
              : `Change Slide ${slideIndex + 1} Photo`}
          </span>
        </button>

        {/* Left-aligned Mudavadi quote + green signature mark */}
        <div className="relative z-10 mx-auto w-full max-w-[1170px] px-6 py-16 lg:py-[70px]">
          <div className="max-w-[540px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.slotId}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-sans text-white">
                  <span className="block text-xl font-light leading-[1.45] text-white/95 sm:text-2xl">
                    {activeSlide.lead}
                  </span>
                  <span className="mt-1 block text-2xl font-bold leading-[1.2] tracking-tight text-white sm:text-3xl">
                    {activeSlide.emphasis}
                  </span>
                </h1>

                {/* Minimal Green Signature Mark matching Mudavadi */}
                <div className="mt-7 inline-flex flex-col">
                  <span className="font-sans text-sm font-semibold tracking-[0.28em] uppercase text-[#71B850]">
                    {SITE_PROFILE.shortTitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-[2px] w-16 bg-[#71B850]"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Discreet bottom slide indicator */}
            <div className="mt-10 flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.slotId}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Hero slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-150 ${
                    idx === slideIndex
                      ? 'w-6 bg-[#71B850]'
                      : 'w-2 bg-white/35 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Hon. Mary Kilena (Borderless portrait left + Bold heading & MORE button right — Screenshot 4) */}
      <section className="bg-white py-20 lg:py-24">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <UploadableMediaFrame
                slotId="home-bio-portrait"
                title="About Hon. Mary Kilena Portrait"
                caption="Hon. Mary Kilena, Member of County Assembly (MCA)"
                aspectRatio="4:3"
                showCaption={false}
                borderless
              />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-[36px]">
                About {SITE_PROFILE.fullName}
              </h2>
              <div className="space-y-4 text-[15px] font-light leading-[1.75] text-[#74757f]">
                <p>
                  Hon. Mary Kilena serves as Member of County Assembly (MCA),
                  representing ward residents with steady legislative diligence,
                  transparent public participation, and practical development
                  oversight.
                </p>
                <p>
                  Before taking her seat in the County Assembly, she dedicated
                  years to grassroots community organizing—championing school
                  bursary transparency, supporting local women’s table-banking
                  groups, and advocating for better rural clinics and water points.
                </p>
                <p>
                  She has recorded tangible community milestones across education,
                  primary health, and household empowerment initiatives.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-9 py-3.5 font-display text-xs font-normal uppercase tracking-[0.18em] text-white transition-colors duration-150 hover:bg-[#ee3036]"
                >
                  More
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 3. Thin Dark CTA Banner (matching Mudavadi Foundation dark centered CTA band) */}
      <section className="group relative bg-[#212121] py-20 text-center text-white overflow-hidden">
        {foundationBgSrc && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={foundationBgSrc}
              alt="The Mary Kilena Foundation"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#212121]/78" />
          </>
        )}

        <input
          ref={foundationBgInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          aria-label="Upload Foundation spotlight banner background"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadPhoto('home-foundation-feature', file);
            e.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={() => foundationBgInputRef.current?.click()}
          className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#ee3036] hover:border-[#ee3036]"
        >
          <ImagePlus className="h-3.5 w-3.5 text-[#71B850]" />
          <span>
            {foundationBgPhoto ? 'Replace Banner Backdrop' : 'Change Banner Backdrop'}
          </span>
        </button>

        <div className="relative z-10 mx-auto max-w-[1170px] px-6 space-y-6">
          <h2 className="font-sans text-3xl font-bold text-white sm:text-[36px]">
            The Mary Kilena Foundation
          </h2>
          <div>
            <Link
              href="/foundation"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-8 py-3.5 font-display text-xs font-normal uppercase tracking-[0.16em] text-white transition-colors duration-150 hover:bg-[#ee3036]"
            >
              The Mary Kilena Foundation
            </Link>
          </div>
          <p className="font-display text-sm font-normal tracking-[0.2em] text-[#71B850] uppercase">
            {SITE_PROFILE.campaignName}
          </p>
        </div>
      </section>

      {/* 4. Political Agenda 4-Column Borderless Grid matching Screenshot 3 */}
      <section className="bg-white py-20 lg:py-24 text-center">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="mx-auto max-w-2xl space-y-3">
            <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-[36px]">
              Political Agenda
            </h2>
            <p className="text-sm font-light text-[#74757f] sm:text-base">
              Below are the Key Pillars of Hon. Mary Kilena’s Agenda:
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {AGENDA_PILLARS.map((pillar) => (
              <article key={pillar.slug} className="text-left space-y-3">
                <UploadableMediaFrame
                  slotId={pillar.slotId}
                  title={pillar.title}
                  aspectRatio="1:1"
                  showCaption={false}
                  compact
                  borderless
                  roundedClass="rounded-[6px]"
                />
                <h3 className="font-sans text-base font-medium text-[#29293A]">
                  <Link
                    href="/agenda"
                    className="hover:text-[#71B850] transition-colors"
                  >
                    {pillar.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/agenda"
              className="inline-flex items-center justify-center rounded-[4px] border-2 border-[#71B850] bg-transparent px-8 py-3 font-display text-xs font-normal uppercase tracking-[0.16em] text-[#29293A] transition-colors duration-150 hover:bg-[#71B850] hover:text-white"
            >
              View My Agenda
            </Link>
          </div>
        </SectionReveal>
      </section>

      {/* 5. Follow Me on Social Media matching Screenshot 5 */}
      <section className="border-t border-[#E8E9EE] bg-white py-20 lg:py-24 text-center">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-[36px]">
            Follow Me on Social Media
          </h2>

          <div className="mx-auto mt-12 grid max-w-[1060px] grid-cols-1 gap-8 md:grid-cols-2">
            {/* Left Column: Facebook Page Card matching Screenshot 5 */}
            <div className="h-[400px] w-full overflow-hidden rounded-lg border border-[#dddfe2] bg-white text-left">
              {hasDirectPageEmbed ? (
                <iframe
                  src={buildFacebookEmbedUrl(facebookUrl)}
                  title="Hon. Mary Kilena Risie Facebook Page Timeline"
                  height={400}
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  className="h-[400px] w-full border-0 bg-white"
                />
              ) : (
                <div className="flex h-full flex-col">
                  {/* Cover Banner (104px) */}
                  <div className="relative h-[104px] shrink-0 overflow-hidden bg-[#212121]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={KILENA_PHOTOS.civicDelegation}
                      alt="Hon. Mary Kilena Risie cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/25" />

                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Hon. Mary Kilena Risie on Facebook"
                      className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition-transform hover:scale-105"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Overlapping Circular Avatar + Page Identity */}
                  <div className="relative flex-1 overflow-y-auto px-5 pb-4">
                    <div className="-mt-9 flex items-end gap-3">
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-sm"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={KILENA_PHOTOS.redShukaPortrait}
                          alt={SITE_PROFILE.campaignName}
                          referrerPolicy="no-referrer"
                          className="h-[72px] w-[72px] object-cover object-[50%_15%]"
                        />
                      </a>
                      <div className="min-w-0 pb-1">
                        <a
                          href={facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block truncate font-sans text-base font-bold text-[#1c1e21] hover:underline"
                        >
                          {SITE_PROFILE.campaignName}
                        </a>
                        <p className="text-xs text-[#65676b]">
                          Member of County Assembly · Rombo Ward
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#1c1e21]">
                      Member of County Assembly (MCA) &amp; Founder, The Mary
                      Kilena Foundation. Your Voice. Your Leader. Your Future.
                    </p>

                    <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#65676b]">
                      <Briefcase className="h-3.5 w-3.5 text-[#65676b]" />
                      <span>Politician</span>
                    </div>

                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#1877f2] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ee3036]"
                    >
                      <Facebook className="h-3.5 w-3.5" />
                      <span>Follow</span>
                    </a>

                    {/* Recent Facebook Post Row */}
                    <div className="mt-4 border-t border-[#e5e7eb] pt-3">
                      <div className="flex items-center gap-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={KILENA_PHOTOS.redShukaPortrait}
                          alt={SITE_PROFILE.campaignName}
                          referrerPolicy="no-referrer"
                          className="h-7 w-7 rounded-full object-cover object-[50%_15%]"
                        />
                        <div className="min-w-0">
                          <a
                            href={facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block truncate text-xs font-semibold text-[#1c1e21] hover:underline"
                          >
                            {SITE_PROFILE.campaignName}
                          </a>
                          <p className="text-[11px] text-[#65676b] tabular-nums">
                            {NEWS_POSTS[0].date}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#1c1e21]">
                        {NEWS_POSTS[0].excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Borderless Video / Featured Speech Embed matching Screenshot 5 */}
            <div className="group relative h-[400px] w-full overflow-hidden bg-[#111111] text-left">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title="Hon. Mary Kilena Risie Featured Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <>
                  <input
                    ref={socialThumbInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="sr-only"
                    aria-label="Upload video thumbnail photo"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadPhoto('social-video-thumb', file);
                      e.target.value = '';
                    }}
                  />

                  {socialThumbSrc && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={socialThumbSrc}
                      alt="Hon. Mary Kilena addressing residents and stakeholders"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_20%] transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/65" />

                  {/* Top YouTube Player Header */}
                  <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 px-4 py-3 text-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={KILENA_PHOTOS.redShukaPortrait}
                      alt={SITE_PROFILE.campaignName}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 shrink-0 rounded-full border border-white/35 object-cover object-[50%_15%]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">
                        {NEWS_POSTS[3].title}
                      </p>
                      <p className="truncate text-xs text-white/75">
                        {SITE_PROFILE.campaignName}
                      </p>
                    </div>
                  </div>

                  {/* Center Red YouTube Play Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedPost(NEWS_POSTS[3])}
                    aria-label="Open featured address"
                    className="absolute left-1/2 top-1/2 z-10 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#ff0000] text-white shadow-lg transition-transform duration-150 group-hover:scale-105"
                  >
                    <Play className="h-6 w-6 fill-white" />
                  </button>

                  {/* Hover-only bottom-right thumbnail upload trigger */}
                  <button
                    type="button"
                    onClick={() => socialThumbInputRef.current?.click()}
                    className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#ee3036]"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-[#71B850]" />
                    <span>{socialThumbPhoto ? 'Replace Cover' : 'Upload Cover'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Quiet Footer Row directly under Social Cards matching Screenshot 5 */}
          <div className="mx-auto mt-5 flex max-w-[1060px] flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowDispatchesFeed((v) => !v)}
                className="font-normal text-[#71B850] transition-colors hover:text-[#ee3036]"
              >
                {showDispatchesFeed
                  ? `Hide Updates from ${SITE_PROFILE.campaignName}`
                  : `Posts by ${SITE_PROFILE.campaignName}`}
              </button>

              <button
                type="button"
                onClick={() => {
                  setFbDraft(isCustomUrl ? facebookUrl : '');
                  setFbError(null);
                  setIsEditingFb((v) => !v);
                  setIsEditingYt(false);
                }}
                className="inline-flex items-center gap-1 text-[#74757f] transition-colors hover:text-[#29293A]"
              >
                <Link2 className="h-3.5 w-3.5 text-[#71B850]" />
                <span>
                  {hasDirectPageEmbed ? 'Change Facebook URL' : 'Connect Facebook Page'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setYtDraft(youtubeEmbedUrl);
                  setYtError(null);
                  setIsEditingYt((v) => !v);
                  setIsEditingFb(false);
                }}
                className="inline-flex items-center gap-1 text-[#74757f] transition-colors hover:text-[#29293A]"
              >
                <Video className="h-3.5 w-3.5 text-[#71B850]" />
                <span>{youtubeEmbedUrl ? 'Change Video' : 'Add YouTube Video'}</span>
              </button>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#71B850] transition-colors hover:text-[#ee3036]"
              >
                <span>Open Facebook</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Collapsible Facebook Page URL Form */}
          {isEditingFb && (
            <form
              onSubmit={handleSaveFbUrl}
              className="mx-auto mt-4 max-w-[1060px] rounded-[4px] border border-[#E8E9EE] bg-[#F7F7F7] p-4 text-left"
            >
              <label
                htmlFor="kilena-fb-url"
                className="block text-xs font-medium text-[#29293A]"
              >
                Paste Hon. Mary Kilena Risie’s exact Facebook Page URL (e.g. https://www.facebook.com/MaryKilenaRisie):
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input
                  id="kilena-fb-url"
                  type="url"
                  value={fbDraft}
                  onChange={(e) => setFbDraft(e.target.value)}
                  placeholder="https://www.facebook.com/MaryKilenaRisie"
                  className="min-w-0 flex-1 rounded-[4px] border border-stone-300 bg-white px-3 py-2 text-xs text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                >
                  Save URL
                </button>
                {isCustomUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      resetFacebookUrl();
                      setIsEditingFb(false);
                      setFbError(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-[4px] border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-[#29293A] hover:bg-stone-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
              {fbError && (
                <p className="mt-2 text-xs text-red-700" role="alert">
                  {fbError}
                </p>
              )}
            </form>
          )}

          {/* Collapsible YouTube Video URL Form */}
          {isEditingYt && (
            <form
              onSubmit={handleSaveYtUrl}
              className="mx-auto mt-4 max-w-[1060px] rounded-[4px] border border-[#E8E9EE] bg-[#F7F7F7] p-4 text-left"
            >
              <label
                htmlFor="kilena-yt-url"
                className="block text-xs font-medium text-[#29293A]"
              >
                Paste a YouTube video link (youtube.com/watch?v=... or youtu.be/...) to embed in the video box:
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <input
                  id="kilena-yt-url"
                  type="url"
                  value={ytDraft}
                  onChange={(e) => setYtDraft(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="min-w-0 flex-1 rounded-[4px] border border-stone-300 bg-white px-3 py-2 text-xs text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                >
                  Embed Video
                </button>
                {youtubeEmbedUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      resetYoutubeUrl();
                      setIsEditingYt(false);
                      setYtError(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-[4px] border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-[#29293A] hover:bg-stone-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Remove Video</span>
                  </button>
                )}
              </div>
              {ytError && (
                <p className="mt-2 text-xs text-red-700" role="alert">
                  {ytError}
                </p>
              )}
            </form>
          )}

          {/* Optional Expandable Posts List when clicking "Posts by Hon. Mary Kilena Risie" */}
          {showDispatchesFeed && (
            <div className="mx-auto mt-6 max-w-[1060px] divide-y divide-[#E8E9EE] rounded-[4px] border border-[#E8E9EE] bg-white text-left">
              {NEWS_POSTS.map((post) => (
                <article
                  key={`feed-${post.id}`}
                  className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs text-[#74757f] tabular-nums">
                      <span className="font-semibold text-[#71B850]">
                        {post.category}
                      </span>{' '}
                      · {post.date}
                    </p>
                    <h4 className="font-sans text-sm font-semibold text-[#29293A]">
                      {post.title}
                    </h4>
                    <p className="text-xs font-light text-[#74757f]">
                      {post.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#71B850] transition-colors hover:text-[#ee3036]"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </SectionReveal>
      </section>

      {/* 6. Get in Touch 2-Column Split */}
      <section className="bg-[#F7F7F7]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="px-6 py-16 sm:px-12 lg:col-span-7 lg:px-16 lg:py-20">
            <div className="mx-auto max-w-xl">
              <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-[36px]">
                Get in Touch
              </h2>

              {contactTicket ? (
                <div className="mt-8 rounded-[4px] border border-[#71B850]/40 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#71B850] shrink-0" />
                    <div className="space-y-2">
                      <h3 className="font-sans text-lg font-semibold text-[#29293A]">
                        Message Sent
                      </h3>
                      <p className="text-sm font-light text-[#74757f]">
                        Your inquiry reference{' '}
                        <span className="font-semibold text-[#29293A] tabular-nums">
                          {contactTicket}
                        </span>{' '}
                        has been logged with the Ward Office.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactTicket(null)}
                        className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleHomeContact}
                  className="mt-8 space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      value={contactForm.firstName}
                      onChange={(e) =>
                        setContactForm((s) => ({
                          ...s,
                          firstName: e.target.value,
                        }))
                      }
                      placeholder="First Name *"
                      aria-label="First Name"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={contactForm.lastName}
                      onChange={(e) =>
                        setContactForm((s) => ({
                          ...s,
                          lastName: e.target.value,
                        }))
                      }
                      placeholder="Last Name"
                      aria-label="Last Name"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="E-mail *"
                      aria-label="Email"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder="Phone"
                      aria-label="Phone"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Your Message *"
                    aria-label="Your Message"
                    className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                  />

                  {contactError && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {contactError}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-8 py-3.5 font-display text-xs font-normal uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#ee3036]"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center border-t border-[#E8E9EE] bg-[#ECEEF2] px-8 py-16 text-[#29293A] lg:col-span-5 lg:border-l lg:border-t-0 lg:px-12">
            <div className="space-y-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#71B850] shadow-xs">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-sans text-2xl font-medium text-[#29293A]">
                {SITE_PROFILE.officeLocation}
              </h3>
              <p className="text-sm font-light leading-relaxed text-[#74757f]">
                Open for ward constituent consultations, bursary verification,
                and community development proposals during regular office hours.
              </p>
              <div className="space-y-1.5 border-t border-stone-300/70 pt-4 text-sm text-[#29293A]">
                <p>{SITE_PROFILE.officeHours}</p>
                <p className="text-[#74757f]">{SITE_PROFILE.wardEmail}</p>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71B850] hover:text-[#ee3036] transition-colors"
                >
                  <span>Open Contacts Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Three-Column Bordered Contact Info Strip */}
      <section className="border-t border-[#E8E9EE] bg-white py-12">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="grid grid-cols-1 divide-y divide-[#E8E9EE] border border-[#E8E9EE] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <Phone className="h-7 w-7 text-[#71B850]" />
              <div className="mt-4 space-y-1 text-sm text-[#29293A] tabular-nums">
                <p>{SITE_PROFILE.wardPhone}</p>
                <p>{SITE_PROFILE.wardPhoneSecondary}</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-8 text-center">
              <Mail className="h-7 w-7 text-[#71B850]" />
              <div className="mt-4 space-y-1 text-sm text-[#29293A]">
                <p>{SITE_PROFILE.wardEmail}</p>
                <p>{SITE_PROFILE.foundationEmail}</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-8 text-center">
              <MapPin className="h-7 w-7 text-[#71B850]" />
              <p className="mt-4 text-sm leading-relaxed text-[#29293A]">
                {SITE_PROFILE.officeLocation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dispatch Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-dispatch-title"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E8E9EE] pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#74757f]">
                  <span className="font-semibold text-[#71B850]">
                    {selectedPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h2
                  id="home-dispatch-title"
                  className="mt-2 font-sans text-2xl font-medium text-[#29293A]"
                >
                  {selectedPost.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close dispatch reader"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E8E9EE] bg-[#F7F7F7] text-[#29293A] hover:bg-stone-200 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-base font-light leading-relaxed text-[#74757f]">
              {selectedPost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-[#E8E9EE] pt-5">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="rounded-[4px] bg-[#71B850] px-5 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
              >
                Close Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
