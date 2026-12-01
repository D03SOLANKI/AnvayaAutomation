'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { servicesData } from '@/data/servicesData';
import { FadeUp } from '@/components/ui/FadeUp';

const CATEGORIES = ['All', 'AI', 'Engineering', 'Growth'] as const;

export default function ServicesClient() {
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const filteredServices =
    selectedCat === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCat);

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Services Hub Header */}
        <FadeUp>
          <div className="quiet-tag mb-3">Services Hub</div>
          <h1 className="text-[clamp(2.25rem,4vw+0.5rem,4.5rem)] font-bold tracking-tight text-ink leading-[1.02] pb-2">
            Our services.
          </h1>
          <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
            Five core disciplines, unified under one studio. Built to eliminate operational friction and engineer compounding digital growth.
          </p>

          {/* Filter Pills */}
          <div className="flex gap-2 flex-wrap mt-6 sm:mt-8">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCat === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-pill text-xs sm:text-[13px] font-semibold transition-all select-none border min-h-[40px] ${
                    isSelected
                      ? 'bg-ink text-ivory border-ink shadow-sm'
                      : 'bg-surface text-ink border-line hover:border-neutral-400'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Grid of Services Cards with Thematic Header Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-14">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                key={service.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="h-full"
              >
                <Link
                  href={`/services/${service.slug}`}
                  data-cursor="view"
                  className="quiet-card overflow-hidden block group h-full flex flex-col justify-between border border-line bg-card hover:border-[#cfcbc1] transition-all duration-300"
                >
                  <div>
                    <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-neutral-200">
                      <img
                        src={service.imageUrl}
                        alt={`${service.title} — ${service.summary}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase bg-surface/90 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-pill text-ink border border-line">
                          {service.category}
                        </span>
                        <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-ivory drop-shadow-md">
                          {service.number}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-md flex items-center justify-center font-serif text-lg text-ink shadow-sm border border-line">
                        {service.iconSymbol}
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink block mb-2.5 group-hover:text-neutral-900 transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-muted text-xs sm:text-sm leading-relaxed font-light mb-4">
                        {service.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {service.disciplines.slice(0, 3).map((d) => (
                          <span
                            key={d}
                            className="text-[10.5px] sm:text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-pill bg-[#F0EDE5] text-[#55524B]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-4 border-t border-line flex items-center justify-between text-xs sm:text-sm text-ink font-semibold group-hover:text-neutral-900 transition-colors">
                    <span className="tracking-wide">Explore discipline</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Discipline Comparison Matrix (Semantic Table for Search & AI Engines) */}
        <section className="mt-16 sm:mt-24 pt-14 sm:pt-16 border-t border-line">
          <div className="quiet-tag mb-3">Engineering Comparison</div>
          <h2 className="text-[clamp(1.6rem,2.8vw+0.25rem,2.75rem)] font-bold tracking-tight text-ink leading-[1.08] mb-3">
            Capabilities &amp; delivery overview.
          </h2>
          <p className="text-sm sm:text-base text-muted font-light max-w-2xl mb-8">
            Compare typical deployment timelines, ideal organizational fit, and core technology stacks across all five Anvaya Automation disciplines.
          </p>

          <div className="overflow-x-auto rounded-[24px] border border-line bg-card">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-line bg-surface/80 text-[11px] uppercase tracking-[0.14em] text-muted font-semibold">
                  <th className="py-4 px-5">Discipline</th>
                  <th className="py-4 px-5">Ideal For</th>
                  <th className="py-4 px-5">Typical Timeline</th>
                  <th className="py-4 px-5">Core Stack</th>
                  <th className="py-4 px-5">Measured Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs sm:text-sm">
                {servicesData.map((s) => (
                  <tr key={s.slug} className="hover:bg-surface/40 transition-colors">
                    <td className="py-4 px-5 font-bold text-ink whitespace-nowrap">
                      <Link href={`/services/${s.slug}`} className="hover:underline">
                        {s.title}
                      </Link>
                    </td>
                    <td className="py-4 px-5 text-muted font-light">{s.idealFor}</td>
                    <td className="py-4 px-5 text-ink font-medium">{s.timeline}</td>
                    <td className="py-4 px-5 text-muted font-light">{s.techStack.slice(0, 4).join(', ')}</td>
                    <td className="py-4 px-5 text-ink font-medium">{s.keyMetric}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Featured Service Detail Teaser */}
        <section className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t border-line">
          <div className="quiet-tag mb-3">Specification Overview</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start">
            <div>
              <h2 className="text-[clamp(1.85rem,3.2vw+0.25rem,3.5rem)] font-bold tracking-tight leading-[1.04] text-ink pb-2">
                AI Automation
              </h2>
              <p className="mt-3 sm:mt-4 text-muted text-sm sm:text-base lg:text-lg leading-relaxed font-light">
                Autonomous workflows and intelligent agent swarms that quietly do the work without human intervention.
              </p>
              <div className="mt-6 sm:mt-8">
                <Link
                  href="/services/ai-automation"
                  className="inline-flex items-center gap-2 bg-ink text-ivory px-6 sm:px-7 py-3 sm:py-3.5 rounded-pill text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-all min-h-[44px]"
                >
                  <span>View full AI specification</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-3.5">
              {servicesData[0].deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-[18px] bg-surface border border-line">
                  <Check className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm md:text-base text-ink font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
