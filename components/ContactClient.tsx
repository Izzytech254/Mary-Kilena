'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Facebook,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_PROFILE } from '@/lib/site-data';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';
import { useFacebookUrl } from '@/hooks/use-facebook-url';

export function ContactClient() {
  const { facebookUrl } = useFacebookUrl();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Ward Constituency Matter',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    setError(null);
    setTicketId(
      `MSG-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`
    );
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'Ward Constituency Matter',
      message: '',
    });
  };

  return (
    <div className="bg-white">
      {/* 1. Dark Breadcrumb Banner */}
      <BreadcrumbBanner
        subtitle="Contacts"
        title="Contacts"
        breadcrumbLabel="Contacts"
        bgSlotId="contact-banner-bg"
      />

      {/* 2. Three-Column Bordered Contact Strip matching musaliamudavadi.com/Home/Contact */}
      <section className="bg-white py-12">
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

      {/* 3. Gray-100 Get in Touch Form Section matching musaliamudavadi.com/Home/Contact */}
      <section className="bg-[#F7F7F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-sans text-3xl font-bold text-[#29293A] sm:text-4xl">
                Get in Touch
              </h2>

              {ticketId ? (
                <div className="mt-8 rounded-[4px] border border-[#71B850]/40 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#71B850] shrink-0" />
                    <div className="space-y-2">
                      <h3 className="font-sans text-lg font-medium text-[#29293A]">
                        Message Received
                      </h3>
                      <p className="text-sm text-[#74757f]">
                        Thank you for reaching out. Your inquiry reference is{' '}
                        <span className="font-semibold text-[#29293A] tabular-nums">
                          {ticketId}
                        </span>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setTicketId(null)}
                        className="rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ee3036]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-4"
                  noValidate
                >
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Names *"
                    aria-label="Names"
                    className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="E-mail *"
                      aria-label="Email"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder="Phone"
                      aria-label="Phone"
                      className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                    />
                  </div>

                  <select
                    value={form.subject}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, subject: e.target.value }))
                    }
                    aria-label="Subject"
                    className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] focus:border-[#71B850] focus:outline-none"
                  >
                    <option value="Ward Constituency Matter">
                      Ward Constituency Matter
                    </option>
                    <option value="Mary Kilena Foundation Support">
                      Mary Kilena Foundation Support
                    </option>
                    <option value="Bursary & Education Inquiry">
                      Bursary &amp; Education Inquiry
                    </option>
                    <option value="Media & Public Engagement">
                      Media &amp; Public Engagement
                    </option>
                  </select>

                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Your Message *"
                    aria-label="Your Message"
                    className="w-full rounded-[4px] border border-stone-300 bg-white px-4 py-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
                  />

                  {error && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#71B850] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-col justify-center rounded-[4px] border border-[#E8E9EE] bg-white p-8 lg:col-span-5">
              <div className="space-y-4">
                <p className="font-display text-xs font-normal uppercase tracking-[0.2em] text-[#71B850]">
                  Consultation Hours
                </p>
                <h3 className="font-sans text-2xl font-medium text-[#29293A]">
                  Ward &amp; Foundation Secretariat
                </h3>
                <p className="text-sm leading-relaxed text-[#74757f]">
                  {SITE_PROFILE.officeLocation}
                </p>
                <p className="text-sm font-medium text-[#29293A]">
                  {SITE_PROFILE.officeHours}
                </p>
                <div className="border-t border-[#E8E9EE] pt-4">
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#71B850] transition-colors hover:text-[#ee3036]"
                  >
                    <Facebook className="h-3.5 w-3.5" />
                    <span>Facebook: {SITE_PROFILE.facebookHandle}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
