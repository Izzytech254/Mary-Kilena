import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ACCOMPLISHMENTS_TIMELINE, SITE_PROFILE } from '@/lib/site-data';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';
import { UploadableMediaFrame } from '@/components/UploadableMediaFrame';
import { SectionReveal } from '@/components/SectionReveal';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'About Hon. Mary Kilena | MCA & Public Service',
    description:
      'Read the biography, County Assembly mandate, and public service accomplishments timeline of Hon. Mary Kilena Risie, Member of County Assembly.',
    path: '/about',
  });
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Dark Breadcrumb Banner */}
      <BreadcrumbBanner
        subtitle="About"
        title={`About ${SITE_PROFILE.fullName}`}
        breadcrumbLabel="About Me"
        bgSlotId="about-banner-bg"
      />

      {/* 2. White 2-Column Biography Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1170px] px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-sans text-3xl font-bold leading-tight text-[#29293A] sm:text-4xl">
                About {SITE_PROFILE.fullName}
              </h2>
              <div className="space-y-4 text-base leading-[1.75] text-[#74757f]">
                <p>
                  Hon. Mary Kilena is a dedicated Member of County Assembly (MCA),
                  grassroots leader, and founder of the Mary Kilena Foundation,
                  committed to transparent county representation and practical
                  ward development.
                </p>
                <p>
                  Her public service began long before entering the County
                  Assembly chambers—mobilizing neighbourhood women’s welfare
                  groups, supporting school parent committees, and advocating for
                  clean water and reliable primary healthcare.
                </p>
                <p>
                  In the County Assembly, she champions open ward public
                  participation, diligent oversight over county infrastructure
                  projects, and accountable bursary distribution for secondary and
                  technical college learners.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/foundation"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#71B850] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#ee3036]"
                >
                  <span>Explore The Foundation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <UploadableMediaFrame
                slotId="about-lead"
                title="Biography Lead Portrait"
                caption="Hon. Mary Kilena, Member of County Assembly (MCA)"
                aspectRatio="4:3"
                showCaption={false}
                borderless
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark #212121 MY ACCOMPLISHMENTS Timeline matching musaliamudavadi.com/Home/About */}
      <section id="our-history" className="bg-[#212121] py-20 text-white">
        <SectionReveal className="mx-auto max-w-[1170px] px-6">
          <div className="text-center mb-14">
            <h2 className="font-sans text-3xl font-bold tracking-wide text-white uppercase sm:text-4xl">
              My Accomplishments
            </h2>
          </div>

          <div className="space-y-12">
            {ACCOMPLISHMENTS_TIMELINE.map((item) => (
              <div
                key={item.slotId}
                className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-start"
              >
                {/* Left Image Aside */}
                <div className="lg:col-span-4">
                  <UploadableMediaFrame
                    slotId={item.slotId}
                    title={item.role}
                    aspectRatio="4:3"
                    showCaption={false}
                    compact
                    borderless
                  />
                </div>

                {/* Vertical Divider & Main Content */}
                <div className="relative lg:col-span-8 lg:border-l lg:border-[#71B850] lg:pl-10 space-y-3">
                  <p className="font-display text-xs font-normal uppercase tracking-[0.2em] text-[#71B850]">
                    {item.period}
                  </p>
                  <h3 className="font-sans text-2xl font-medium text-white">
                    {item.role}
                  </h3>
                  <ul className="space-y-3 pt-2 text-sm leading-relaxed text-[#c5c6cd]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#71B850] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
