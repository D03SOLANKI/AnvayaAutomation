'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PearlSphere } from '@/components/ui/PearlSphere';
import { HairlineRing } from '@/components/ui/HairlineRing';
import { FadeUp } from '@/components/ui/FadeUp';
import { Magnetic } from '@/components/ui/Magnetic';
import { guidingPrinciples, projectApproachStages } from '@/data/teamData';
import { studioFactSheet } from '@/data/aeoData';

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-bg text-ink pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* HERO SECTION */}
        <FadeUp>
          <div className="mb-14 sm:mb-20">
            <div className="quiet-tag mb-3">About Anvaya Automation</div>
            <h1 className="text-[clamp(2.25rem,4vw+0.5rem,4.5rem)] font-bold tracking-tight mb-4 sm:mb-6 leading-[1.02] pb-2">
              A studio built on clarity.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-4xl font-normal leading-relaxed text-ink">
              <span>We help growing companies replace manual operational drag with </span>
              <span className="text-[#88847A]">
                deterministic automation, modern software architecture, and systems that compound revenue.
              </span>
            </p>
          </div>
        </FadeUp>

        {/* OUR STORY SECTION */}
        <section className="py-12 sm:py-20 border-t border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <FadeUp>
                <div className="quiet-tag mb-3">Our Story</div>
                <h2 className="text-[clamp(1.85rem,3.2vw+0.25rem,3.5rem)] font-bold tracking-tight text-ink mb-4 sm:mb-6 leading-[1.04] pb-2">
                  From eliminating friction to unified digital ecosystems.
                </h2>
                <div className="space-y-4 sm:space-y-6 text-sm sm:text-base lg:text-lg text-muted font-light leading-relaxed">
                  <p>
                    Anvaya Automation was founded on a singular conviction: technology should reduce effort, not manufacture complexity. Too many growing businesses find themselves burdened by tool fatigue—juggling disconnected SaaS subscriptions, fragile manual spreadsheets, and software that creates more busywork than it eliminates.
                  </p>
                  <p>
                    We operate as a focused engineering studio. We do not pitch hype, speculative promises, or buzzwords. We conduct rigorous operational audits, pinpoint high-ROI friction, and engineer deterministic software composed to run quietly, dependably, and at scale.
                  </p>
                </div>
              </FadeUp>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-center justify-center relative min-h-[300px] sm:min-h-[380px]"
            >
              <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[360px] lg:h-[360px] flex items-center justify-center">
                <HairlineRing size={340} className="scale-85 sm:scale-100" />
                <PearlSphere size={220} className="scale-85 sm:scale-100" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* STUDIO AT A GLANCE (STRUCTURED ENTITY FACT SHEET FOR AEO & GEO) */}
        <section className="py-12 sm:py-16 border-t border-line">
          <FadeUp>
            <div className="quiet-tag mb-3">Studio Fact Sheet</div>
            <h2 className="text-[clamp(1.6rem,2.6vw+0.25rem,2.75rem)] font-bold tracking-tight text-ink mb-8 leading-[1.06]">
              Anvaya Automation at a glance.
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {studioFactSheet.map((fact) => (
                <div
                  key={fact.label}
                  className="quiet-card p-5 sm:p-6 rounded-[20px] border border-line bg-card"
                >
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted font-semibold mb-2">
                    {fact.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-semibold text-ink leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </section>

        {/* GUIDING PRINCIPLES */}
        <section className="my-12 sm:my-16 p-6 sm:p-10 lg:p-16 rounded-[28px] sm:rounded-[36px] bg-[#121212] text-[#F4F2EE] border border-white/10 relative overflow-hidden">
          <FadeUp>
            <div className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C9B99A] mb-3">
              Guiding Principles
            </div>
            <h2 className="text-[clamp(1.85rem,3.2vw+0.25rem,3.5rem)] font-bold tracking-tight mb-8 sm:mb-12 leading-[1.04] pb-2 text-white">
              Values that anchor our craft.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {guidingPrinciples.map((val, idx) => (
              <FadeUp key={val.title} delay={idx * 0.1}>
                <div className="p-6 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C9B99A] mb-2.5">
                      {val.eyebrow}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 text-white">
                      {val.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A8A59E] font-light leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                  <div className="pt-6 sm:pt-8 mt-6 border-t border-white/5 flex items-center gap-2 text-xs text-[#C9B99A] font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-champagne" />
                    <span className="tracking-wider uppercase text-[11px]">Architectural Mandate</span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* HOW WE APPROACH EVERY PROJECT */}
        <section className="py-14 sm:py-20 border-b border-line">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
              <div>
                <div className="quiet-tag mb-3">Engagement Blueprint</div>
                <h2 className="text-[clamp(1.85rem,3.2vw+0.25rem,3.5rem)] font-bold tracking-tight text-ink leading-[1.04] pb-2">
                  How we approach every project.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-muted max-w-md font-light leading-relaxed">
                A disciplined, four-phase engineering framework engineered for transparent delivery, rapid velocity, and absolute reliability.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {projectApproachStages.map((stage, idx) => (
              <FadeUp key={stage.step} delay={idx * 0.08}>
                <div className="quiet-card rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 border border-line bg-card hover:border-[#cfcbc1] transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-ink text-ivory flex items-center justify-center font-bold text-xs sm:text-sm mb-5 sm:mb-6 shadow-sm">
                      {stage.step}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink mb-1">
                      {stage.phase}
                    </h3>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#8C7A5B] mb-2.5 sm:mb-3">
                      {stage.subtitle}
                    </div>
                    <p className="text-xs sm:text-sm text-muted font-light leading-relaxed mb-5 sm:mb-6">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="pt-4 sm:pt-5 border-t border-line/70">
                    <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-muted block mb-1">
                      Key Deliverable:
                    </span>
                    <span className="text-xs font-bold text-ink leading-snug block">
                      {stage.deliverable}
                    </span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* FINAL CTA BANNER */}
        <FadeUp delay={0.1}>
          <div className="mt-8 p-8 sm:p-12 lg:p-16 rounded-[28px] sm:rounded-[36px] bg-[#121212] text-[#F4F2EE] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <span className="text-[11.5px] sm:text-[12px] tracking-[0.16em] uppercase text-[#C9B99A] mb-2.5 sm:mb-3 block font-semibold">
                COLLABORATE WITH US
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2.5 sm:mb-3 text-white">
                Let&apos;s build something enduring.
              </h3>
              <p className="text-sm sm:text-base text-[#A8A59E] font-light leading-relaxed">
                Tell us about your operational friction or application goals. We evaluate your requirements and respond with a technical review within 24 hours.
              </p>
            </div>
            <div className="relative z-10 flex-shrink-0">
              <Magnetic>
                <Link
                  href="/contact"
                  className="bg-ivory text-ink hover:bg-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-pill font-semibold text-xs sm:text-sm shadow-md min-h-[46px] whitespace-nowrap inline-flex items-center gap-2.5 transition-all"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
