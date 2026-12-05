'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import {
  AGENDA_PILLARS,
  AGENDA_TEN_POINTS,
  AgendaItem,
} from '@/lib/site-data';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';
import { UploadableMediaFrame } from '@/components/UploadableMediaFrame';
import { SectionReveal } from '@/components/SectionReveal';

export function AgendaClient() {
  const [activePillar, setActivePillar] = useState<AgendaItem | null>(null);
  const [proposal, setProposal] = useState({
    residentName: '',
    contact: '',
    village: '',
    sector: AGENDA_PILLARS[0].title,
    description: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !proposal.residentName.trim() ||
      !proposal.contact.trim() ||
      !proposal.description.trim()
    ) {
      setError('Please enter your name, phone or email, and ward proposal details.');
      return;
    }
    setError(null);
    setSubmittedCode(
      `WARD-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`
    );
    setProposal({
      residentName: '',
      contact: '',
      village: '',
      sector: AGENDA_PILLARS[0].title,
      description: '',
    });
  };

  return (
    <div className="bg-white">
      {/* 1. Dark Breadcrumb Banner */}
      <BreadcrumbBanner
        subtitle="Agendas"
        title="Agenda"
        breadcrumbLabel="Agenda"
        bgSlotId="agenda-banner-bg"
      />

      {/* 2. A Few Words About Our Ward Agenda (10-point numbered list matching Mudavadi Agenda) */}
      <section className="bg-[#F7F7F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="max-w-4xl space-y-6">
            <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-4xl">
              A Few Words About Hon. Mary Kilena’s Ward Agenda
            </h2>
            <p className="text-base font-light leading-relaxed text-[#74757f]">
              Our Ward Development Agenda focuses on practical, accountable
              county investments that directly improve daily household life,
              education access, healthcare, and local livelihoods. It aims at
              achieving the following:
            </p>

            <ol className="space-y-3 pt-2">
              {AGENDA_TEN_POINTS.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#29293A] sm:text-base"
                >
                  <span className="font-semibold text-[#71B850] tabular-nums shrink-0">
                    {index + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            <div className="pt-3">
              <a
                href="#pillars"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-7 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pillars of the Ward Agenda (3-column visual grid) */}
      <section id="pillars" className="bg-white py-20 text-center">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="mx-auto max-w-2xl space-y-3">
            <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-4xl">
              Pillars of the Ward Agenda
            </h2>
            <p className="text-base font-light text-[#74757f]">
              Here is a collection of the main Pillars guiding County Assembly
              oversight and ward priorities:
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
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setActivePillar(pillar)}
                    className="text-left font-sans text-base font-medium text-[#29293A] hover:text-[#71B850] transition-colors"
                  >
                    {pillar.title}
                  </button>
                  <p className="text-xs font-light leading-relaxed text-[#74757f] line-clamp-2">
                    {pillar.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 4. Dark Dignity Call-to-Action Banner matching Mudavadi Agenda */}
      <section className="bg-[#212121] py-20 text-center text-white">
        <div className="mx-auto max-w-[1170px] px-6 space-y-5">
          <h2 className="font-sans text-3xl font-light text-white sm:text-4xl">
            Every Resident Ought To Live A Life With{' '}
            <span className="font-bold">Dignity</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed text-[#a5a5a5] sm:text-base">
            Share ward infrastructure needs, school priorities, or community
            proposals directly with Hon. Mary Kilena’s public participation desk.
          </p>
          <div className="pt-2">
            <a
              href="#ward-proposal"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-7 py-3.5 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
            >
              Submit Proposal
            </a>
          </div>
        </div>
      </section>

      {/* 5. Citizen Public Participation Submission */}
      <section id="ward-proposal" className="bg-[#F7F7F7] py-16">
        <SectionReveal className="mx-auto max-w-4xl px-6">
          <div className="rounded-[4px] border border-[#E8E9EE] bg-white p-8 sm:p-10">
            <div className="max-w-2xl space-y-2">
              <p className="font-display text-xs font-normal uppercase tracking-[0.2em] text-[#71B850]">
                Public Participation Desk
              </p>
              <h2 className="font-sans text-3xl font-light text-[#29293A]">
                Submit a <span className="font-semibold">Ward Development Memorandum</span>
              </h2>
              <p className="text-sm font-light leading-relaxed text-[#74757f]">
                Recommend a community road culvert, water borehole repair,
                dispensary upgrade, or ECDE facility need for consideration in the
                upcoming County Annual Development Plan.
              </p>
            </div>

            {submittedCode ? (
              <div className="mt-8 rounded border border-[#71B850]/40 bg-[#71B850]/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#71B850] shrink-0" />
                  <div className="space-y-2">
                    <h3 className="font-sans text-lg font-semibold text-[#29293A]">
                      Memorandum Recorded
                    </h3>
                    <p className="text-sm font-light text-[#74757f]">
                      Your submission reference{' '}
                      <span className="font-semibold text-[#29293A] tabular-nums">
                        {submittedCode}
                      </span>{' '}
                      has been added to the Ward Public Participation docket.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedCode(null)}
                      className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                    >
                      Submit Another Proposal
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleProposalSubmit}
                className="mt-8 space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-name"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Resident or Committee Name *
                    </label>
                    <input
                      id="agenda-name"
                      type="text"
                      value={proposal.residentName}
                      onChange={(e) =>
                        setProposal((s) => ({
                          ...s,
                          residentName: e.target.value,
                        }))
                      }
                      placeholder="Full name"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-contact"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Phone or Email *
                    </label>
                    <input
                      id="agenda-contact"
                      type="text"
                      value={proposal.contact}
                      onChange={(e) =>
                        setProposal((s) => ({ ...s, contact: e.target.value }))
                      }
                      placeholder="+254 7XX XXX XXX or email"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-village"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Village / Trading Centre
                    </label>
                    <input
                      id="agenda-village"
                      type="text"
                      value={proposal.village}
                      onChange={(e) =>
                        setProposal((s) => ({ ...s, village: e.target.value }))
                      }
                      placeholder="e.g. Central Market / Sub-location"
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm focus:border-[#71B850] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-sector"
                      className="block text-xs font-semibold text-[#29293A]"
                    >
                      Priority Sector
                    </label>
                    <select
                      id="agenda-sector"
                      value={proposal.sector}
                      onChange={(e) =>
                        setProposal((s) => ({ ...s, sector: e.target.value }))
                      }
                      className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm focus:border-[#71B850] focus:bg-white focus:outline-none"
                    >
                      {AGENDA_PILLARS.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="agenda-desc"
                    className="block text-xs font-semibold text-[#29293A]"
                  >
                    Community Priority Details *
                  </label>
                  <textarea
                    id="agenda-desc"
                    rows={4}
                    value={proposal.description}
                    onChange={(e) =>
                      setProposal((s) => ({ ...s, description: e.target.value }))
                    }
                    placeholder="Describe the project location, number of households served, and urgency."
                    className="w-full rounded-[4px] border border-stone-300 bg-[#F7F7F7] px-3.5 py-2.5 text-sm focus:border-[#71B850] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#71B850] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                >
                  <span>Log Ward Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </SectionReveal>
      </section>

      {/* Pillar Detail Modal */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="agenda-modal-title"
        >
          <div className="w-full max-w-xl rounded bg-white p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E8E9EE] pb-4">
              <div>
                <p className="font-display text-xs font-normal uppercase tracking-[0.16em] text-[#71B850] tabular-nums">
                  {activePillar.number}. Sector Priority
                </p>
                <h2
                  id="agenda-modal-title"
                  className="mt-1 font-sans text-2xl font-medium text-[#29293A]"
                >
                  {activePillar.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePillar(null)}
                aria-label="Close pillar details"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E8E9EE] bg-[#F7F7F7] text-[#29293A] hover:bg-stone-200 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm font-light leading-relaxed text-[#74757f]">
              {activePillar.summary}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-[#E8E9EE] pt-4 text-sm text-[#29293A]">
              {activePillar.priorities.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71B850] shrink-0"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-[#E8E9EE] pt-4">
              <span className="text-xs text-[#74757f] tabular-nums">
                {activePillar.outcomeMetric}
              </span>
              <button
                type="button"
                onClick={() => setActivePillar(null)}
                className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
