'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { projectsData } from '@/data/projectsData';
import { FadeUp } from '@/components/ui/FadeUp';
import { Magnetic } from '@/components/ui/Magnetic';

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-32 sm:pt-40 pb-20 text-center max-w-xl mx-auto px-5 sm:px-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Case Study Not Found</h1>
        <p className="mt-4 text-muted text-sm sm:text-base">The requested case study could not be located.</p>
        <Link href="/projects" className="mt-6 inline-block bg-ink text-ivory px-6 py-3 rounded-pill text-xs sm:text-sm">
          Return to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back Link */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/projects"
            className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Case Studies</span>
          </Link>
        </div>

        {/* Case Study Header */}
        <FadeUp>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <span className="quiet-tag">{project.serviceTag}</span>
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-muted">· {project.year}</span>
          </div>

          <h1 className="text-[clamp(2rem,3.8vw+0.25rem,4rem)] font-bold tracking-tight text-ink leading-[1.02] pb-2">
            {project.title}
          </h1>

          <p className="mt-4 sm:mt-6 text-muted text-sm sm:text-base lg:text-lg max-w-3xl leading-relaxed font-light">
            {project.summary}
          </p>
        </FadeUp>

        {/* Hero Image Showcase */}
        <div className="mt-8 sm:mt-12 h-64 sm:h-80 md:h-96 lg:h-[420px] w-full rounded-[24px] sm:rounded-[32px] overflow-hidden relative border border-line bg-neutral-200 shadow-sm">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between text-ivory">
            <div className="text-xs sm:text-sm md:text-base font-semibold drop-shadow-sm">
              Client: {project.client}
            </div>
            <span className="text-[10.5px] sm:text-xs font-semibold tracking-[0.14em] uppercase bg-surface/90 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-pill text-ink border border-line">
              Verified Production Case
            </span>
          </div>
        </div>

        {/* Results / Key Metrics Row */}
        <section className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-line">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="quiet-card p-6 sm:p-8 rounded-[22px] sm:rounded-[26px]">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink block mb-2">
                  {metric.value}
                </span>
                <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-medium">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge & Approach Split Grid */}
        <section className="mt-14 sm:mt-20 pt-12 sm:pt-16 border-t border-line grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          <div>
            <div className="quiet-tag mb-3">The Challenge</div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ink mb-3 sm:mb-4">
              Operational friction before Anvaya
            </h2>
            <p className="text-muted text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              {project.challenge}
            </p>
          </div>

          <div>
            <div className="quiet-tag mb-3">The Solution</div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ink mb-3 sm:mb-4">
              Engineering clarity &amp; systems
            </h2>
            <p className="text-muted text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Approach Detailed Narrative */}
        <section className="mt-12 sm:mt-16 p-6 sm:p-10 lg:p-12 rounded-[24px] sm:rounded-[28px] bg-surface border border-line">
          <div className="quiet-tag mb-3">Architecture &amp; Delivery</div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ink mb-3 sm:mb-4">
            How we designed the solution
          </h2>
          <p className="text-neutral-700 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
            {project.approach}
          </p>

          {/* Tech Stack Tags */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-line flex flex-wrap gap-2 sm:gap-2.5 items-center">
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-medium mr-2">Technologies Used:</span>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-bg border border-line px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-pill text-[11px] sm:text-[12px] font-medium tracking-[0.14em] uppercase text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Testimonial Quote if present */}
        {project.testimonial && (
          <section className="mt-14 sm:mt-20 pt-12 sm:pt-16 border-t border-line">
            <div className="quiet-tag mb-3 sm:mb-4">Client Verification</div>
            <div className="quiet-card p-6 sm:p-10 lg:p-12 rounded-[24px] sm:rounded-[28px] relative overflow-hidden">
              <p className="text-lg sm:text-xl lg:text-2xl text-ink font-normal leading-relaxed max-w-4xl">
                &ldquo;{project.testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-line flex items-center justify-between">
                <div>
                  <strong className="text-ink text-sm sm:text-base block font-bold">{project.testimonial.author}</strong>
                  <span className="text-xs text-muted font-normal">{project.testimonial.role}, {project.client}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-champagne" />
                  <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase">Verified Deployment</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          <div>
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] font-medium text-muted block mb-1">
              Have a similar operational challenge?
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ink">
              Let&apos;s build an automated solution.
            </h3>
          </div>

          <Magnetic>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-ink text-ivory px-7 sm:px-8 py-3 sm:py-3.5 rounded-pill text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-all select-none min-h-[44px]"
            >
              <span>Discuss your requirements</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Magnetic>
        </section>
      </div>
    </div>
  );
}
