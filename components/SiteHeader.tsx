'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_PROFILE } from '@/lib/site-data';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/agenda', label: 'Agenda' },
  { href: '/foundation', label: 'The Mary Kilena Foundation' },
  { href: '/news', label: 'News' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contacts' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === '/foundation') {
      return (
        pathname === '/foundation' ||
        pathname.toLowerCase() === '/marykilenafoundation'
      );
    }
    return pathname === href;
  };

  return (
    <>
      {/* Top Info Bar: scrolls away naturally when the user starts scrolling */}
      <div className="hidden border-b border-[#E8E9EE] bg-white md:block">
        <div className="mx-auto flex max-w-[1170px] items-center justify-between gap-6 px-6 py-4">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-lg font-bold tracking-[0.18em] uppercase text-[#29293A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#71B850]"
          >
            {SITE_PROFILE.shortTitle}
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E9EE] text-[#71B850] shrink-0">
                <Phone className="h-4 w-4" />
              </span>
              <div className="text-xs leading-snug text-[#74757f] tabular-nums">
                <p>{SITE_PROFILE.wardPhone}</p>
                <p>{SITE_PROFILE.wardPhoneSecondary}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E9EE] text-[#71B850] shrink-0">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="text-xs leading-snug text-[#74757f]">
                <p className="text-[#29293A] font-medium">
                  Office of the MCA — Rombo Ward
                </p>
                <p>{SITE_PROFILE.officeLocation}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] bg-[#71B850] px-6 py-3 font-display text-xs font-normal tracking-[0.16em] uppercase text-white transition-colors duration-150 hover:bg-[#ee3036] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#71B850]"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar: direct child of body so it stays pinned at top on scroll */}
      <header className="sticky top-0 z-40 border-b border-[#E8E9EE] bg-white/95 backdrop-blur-sm">
        {/* Desktop centered Oswald navigation row */}
        <nav
          aria-label="Primary Navigation"
          className="mx-auto hidden max-w-[1170px] items-center justify-center gap-8 px-6 py-3.5 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-[13px] font-normal uppercase tracking-[0.1em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#71B850] ${
                  active
                    ? 'text-[#71B850]'
                    : 'text-[#29293A] hover:text-[#71B850]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile sticky bar */}
        <div className="flex items-center justify-between px-6 py-3 md:hidden">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-sans text-base font-bold tracking-[0.16em] uppercase text-[#29293A] whitespace-nowrap shrink-0"
          >
            {SITE_PROFILE.shortTitle}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E8E9EE] bg-white text-[#29293A] transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#71B850]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E8E9EE] bg-white px-6 py-4 md:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isRouteActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded px-3 py-3 font-display text-sm uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? 'bg-[#71B850] text-white'
                        : 'text-[#29293A] hover:bg-[#F7F7F7]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-[#71B850] px-4 py-2.5 font-display text-sm uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#ee3036]"
              >
                Get In Touch
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
