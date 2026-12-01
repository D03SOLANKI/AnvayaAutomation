'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react';
import { ServiceDetail } from '@/data/servicesData';
import { ProjectItem } from '@/data/projectsData';
import { FadeUp } from '@/components/ui/FadeUp';
import { Magnetic } from '@/components/ui/Magnetic';

interface Props {
  service: ServiceDetail;
  nextService: ServiceDetail;
  relatedProject: ProjectItem;
}

export default function ServiceDetailClient({ service, nextService, relatedProject }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb / Back button */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-muted">
          <Link
            href="/services"
            className="hover:text-ink transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>
          <span>/</span>
          <span className="text-ink">{service.title}</span>
        </nav>

        {/* Editorial Split Header */}
        <FadeUp>
          <div className="pb-10 sm:pb-12 mb-8 sm:mb-10 border-b border-line">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="quiet-tag mb-3">{service.category} · Discipline {service.number}</div>
                <h1 className="text-[clamp(2rem,3.8vw+0.25rem,4rem)] font-bold tracking-tight text-ink leading-[1.04] pb-2">
                  {service.title}
                </h1>
                <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
                  {service.description}
                </p>

                {/* Quick Specification Strip (AEO / GEO Fact Signals) */}
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs max-w-2xl">
                  <div className="px-4 py-3 rounded-2xl bg-surface border border-line">
                    <dt className="uppercase tracking-[0.12em] text-muted font-semibold text-[10px] mb-1">
                      Typical Delivery Timeline
                    </dt>
                    <dd className="font-semibold text-ink text-sm">{service.timeline}</dd>
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-surface border border-line">
                    <dt className="uppercase tracking-[0.12em] text-muted font-semibold text-[10px] mb-1">
                      Best Suited For
                    </dt>
                    <dd className="font-semibold text-ink text-sm">{service.idealFor}</dd>
                  </div>
                </dl>

                <div className="mt-6 sm:mt-8 flex items-center gap-4">
                  <Magnetic>
                    <Link
                      href="/contact"
                      className="bg-ink text-ivory hover:bg-neutral-800 transition-all inline-flex items-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 rounded-pill text-xs sm:text-sm font-semibold tracking-wide shadow-sm min-h-[44px]"
                    >
                      <span>Start a project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Magnetic>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[500px] h-60 sm:h-72 md:h-80 lg:h-[340px] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-line bg-card shadow-md relative group">
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} solutions and architecture by Anvaya Automation`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between text-ivory">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface/90 backdrop-blur-md flex items-center justify-center font-serif text-base sm:text-lg text-ink shadow-sm">
                      {service.iconSymbol}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase bg-surface/90 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-pill text-ink border border-line shadow-sm">
                      Discipline {service.number}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* What We Deliver & Disciplines Split */}
        <section className="mt-6 sm:mt-8 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <div>
              <div className="quiet-tag mb-3">Core Scope</div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink mb-5 sm:mb-6">
                Disciplines &amp; capabilities
              </h2>
              <div className="space-y-3">
                {service.disciplines.map((d, idx) => (
                  <div key={idx} className="p-3.5 sm:p-4 rounded-2xl bg-surface border border-line flex items-center gap-3">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-line flex items-center justify-center text-xs text-muted font-bold bg-card">
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm md:text-base font-semibold text-ink">{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="quiet-card p-6 sm:p-8 lg:p-10 flex flex-col justify-between rounded-[24px] sm:rounded-[28px]">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-ink block mb-5 sm:mb-6">What we deliver</h2>
                <div className="space-y-3.5 sm:space-y-4">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3.5">
                      <Check className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base text-muted font-normal leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-line flex flex-wrap gap-2">
                <span className="text-xs uppercase tracking-wider text-muted font-semibold w-full mb-1">
                  Technologies
                </span>
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-pill bg-[#EDE9E0] text-ink font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t border-line">
          <div className="quiet-tag mb-3">Structured Execution</div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink mb-8 sm:mb-10">
            Four-step delivery methodology
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="p-6 sm:p-7 rounded-[22px] sm:rounded-[26px] bg-surface border border-line flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wider text-champagne mb-2.5 sm:mb-3 block">
                    STEP {step.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Production Case Study Link (Internal Link Equity) */}
        {relatedProject && (
          <section className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-line">
            <div className="quiet-card rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 border border-line bg-surface flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="quiet-tag mb-2">Verified Case Study</div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-ink mb-1">
                  {relatedProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted font-light max-w-2xl">
                  {relatedProject.summary}
                </p>
              </div>
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill border border-ink text-xs sm:text-sm font-semibold text-ink hover:bg-ink hover:text-ivory transition-colors whitespace-nowrap"
              >
                <span>View case study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}

        {/* FAQs — All answers remain mounted in SSR HTML for AEO/GEO */}
        <section className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t border-line">
          <div className="quiet-tag mb-3">Common Inquiries</div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink mb-6 sm:mb-8">
            Frequently asked questions
          </h2>

          <div className="space-y-3.5 sm:space-y-4 max-w-3xl">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="quiet-card rounded-2xl overflow-hidden border border-line"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-ink"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-ink' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm md:text-base text-muted font-light leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Next Service Navigation */}
        <div className="mt-16 sm:mt-24 pt-10 sm:pt-12 border-t border-line flex items-center justify-between">
          <Link
            href="/services"
            className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-muted hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Services</span>
          </Link>

          <Link
            href={`/services/${nextService.slug}`}
            className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-ink hover:text-neutral-800 transition-colors flex items-center gap-1.5"
          >
            <span>Next: {nextService.title}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
