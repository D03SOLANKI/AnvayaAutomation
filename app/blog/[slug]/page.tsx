import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blogsData } from '@/data/blogsData';
import { siteConfig } from '@/data/siteData';
import { getBlogPostSchema, parseMonthYearToIso } from '@/lib/schema';
import ReadingProgressBar from '@/components/blog/ReadingProgressBar';
import ArticleTOC from '@/components/blog/ArticleTOC';
import ShareButtons from '@/components/blog/ShareButtons';
import FadeUp from '@/components/ui/FadeUp';
import Magnetic from '@/components/ui/Magnetic';
import { ArrowLeft, Clock, Calendar, ArrowRight, User, Linkedin, ArrowUpRight } from 'lucide-react';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogsData.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Article Not Found' };

  const pageUrl = `${siteConfig.url}/blog/${post.slug}`;
  const publishedIso = parseMonthYearToIso(post.date);

  return {
    title: post.title,
    description: post.summary,
    keywords: [
      post.category,
      post.title,
      'Anvaya Automation',
      post.author.name,
      ...post.toc.map((t) => t.title.replace(/^\d+\.\s*/, '')),
    ],
    authors: [{ name: post.author.name, url: post.author.linkedin || siteConfig.founder.linkedinUrl }],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${post.title} | Anvaya Automation`,
      description: post.summary,
      type: 'article',
      url: pageUrl,
      publishedTime: publishedIso,
      authors: [post.author.name],
      section: post.category,
      images: [
        {
          url: post.imageUrl,
          width: 1200,
          height: 800,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | Anvaya Automation`,
      description: post.summary,
      images: [post.imageUrl],
    },
  };
}

export default function BlogDetailPage({ params }: Props) {
  const post = blogsData.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const pageUrl = `${siteConfig.url}/blog/${post.slug}`;
  const relatedPosts = blogsData
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const authorLinkedinUrl = post.author.linkedin || siteConfig.founder.linkedinUrl;
  const jsonLd = getBlogPostSchema(post, pageUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgressBar />

      <article className="min-h-screen bg-bg text-ink pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb & Back */}
          <FadeUp>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-muted mb-6 sm:mb-8">
              <Link href="/blog" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to blog
              </Link>
              <span>/</span>
              <span className="text-ink">{post.category}</span>
            </nav>
          </FadeUp>

          {/* Article Header & Editorial Layout */}
          <FadeUp delay={0.1}>
            <div className="pb-8 sm:pb-10 mb-8 sm:mb-12 border-b border-line">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase text-muted mb-4 sm:mb-5">
                    <span className="px-2.5 sm:px-3 py-1 rounded-pill bg-card border border-line text-ink">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime} read
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                  </div>

                  <h1 className="text-[clamp(1.85rem,3.4vw+0.25rem,3.5rem)] font-bold tracking-tight text-ink mb-5 sm:mb-6 leading-[1.08]">
                    {post.title}
                  </h1>

                  {/* Author Strip & Share */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-ink text-ivory flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs">
                        {post.author.name[0]}
                      </div>
                      <div>
                        <a
                          href={authorLinkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/author inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ink hover:text-[#0A66C2] transition-colors"
                          title="Connect with Yash Prajapati on LinkedIn"
                        >
                          <span>{post.author.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover/author:text-[#0A66C2] transition-transform group-hover/author:translate-x-0.5 group-hover/author:-translate-y-0.5" />
                        </a>
                        <div className="text-[11px] sm:text-xs text-muted font-normal">
                          {post.author.designation} · <span className="font-semibold text-ink/80">{post.author.company}</span>
                        </div>
                      </div>
                    </div>

                    <ShareButtons title={post.title} authorLinkedin={authorLinkedinUrl} />
                  </div>
                </div>

                {/* Right: Compact Editorial Visual */}
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <div className="w-full max-w-[380px] h-44 sm:h-56 rounded-[20px] sm:rounded-[24px] overflow-hidden border border-line bg-card shadow-sm relative group">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Main Content Layout with Reading Column + Sticky Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 max-w-[700px]">
              {/* Answer-First Summary Box (AEO / GEO Quick Summary) */}
              <div className="mb-8 p-5 sm:p-6 rounded-[20px] bg-surface border border-line">
                <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#8C7A5D] font-bold block mb-1.5">
                  Executive Summary
                </span>
                <p className="text-sm sm:text-base text-ink font-normal leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <p className="text-lg sm:text-xl lg:text-2xl text-ink font-normal leading-relaxed mb-8 sm:mb-10 pb-6 sm:pb-8 border-b border-line">
                {post.content.intro}
              </p>

              {/* Pull Quote */}
              <blockquote className="my-8 sm:my-12 pl-5 sm:pl-8 border-l-2 border-ink py-2">
                <p className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug text-ink">
                  &ldquo;{post.pullQuote}&rdquo;
                </p>
                <cite className="block mt-3 sm:mt-4 text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted not-italic font-medium">
                  — Principles of Quiet Automation
                </cite>
              </blockquote>

              {/* Article Content Sections */}
              <div className="space-y-8 sm:space-y-12 text-sm sm:text-base lg:text-lg leading-relaxed text-ink font-light">
                {post.content.sections.map((section) => (
                  <FadeUp key={section.id}>
                    <section id={section.id} className="scroll-mt-32">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink mb-3 sm:mb-5">
                        {section.title}
                      </h2>
                      <div className="space-y-4 sm:space-y-5 text-ink">
                        {section.paragraphs.map((para, i) => (
                          <p key={i} className="leading-relaxed">
                            {para}
                          </p>
                        ))}
                      </div>
                    </section>
                  </FadeUp>
                ))}

                {/* Conclusion Block */}
                <FadeUp>
                  <div className="p-6 sm:p-8 rounded-[22px] sm:rounded-[24px] bg-card border border-line mt-8 sm:mt-12">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink mb-2.5 sm:mb-3">
                      Conclusion &amp; Key Takeaway
                    </h3>
                    <p className="text-sm sm:text-base text-muted font-normal leading-relaxed">
                      {post.content.conclusion}
                    </p>
                  </div>
                </FadeUp>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 sticky top-28 space-y-6">
              <div className="quiet-card rounded-[22px] sm:rounded-[24px] p-5 sm:p-6 border border-line bg-card">
                <div className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] font-semibold text-muted mb-3 sm:mb-4">
                  Contents
                </div>
                <ArticleTOC items={post.toc} />
              </div>

              <div className="quiet-card rounded-[22px] sm:rounded-[24px] p-5 sm:p-6 border border-line bg-card">
                <div className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] font-semibold text-muted mb-3">
                  Author
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-line flex items-center justify-center font-medium text-xs sm:text-sm text-ink flex-shrink-0">
                    <User className="w-4 h-4 text-muted" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs sm:text-sm font-bold text-ink">
                      {post.author.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#8C7A5D] font-semibold mt-0.5">
                      {post.author.designation}
                    </p>
                    <p className="text-[10.5px] sm:text-[11px] text-muted font-semibold tracking-wide">
                      {post.author.company}
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted leading-relaxed mt-2 font-light">
                      Focusing on calm, scalable workflows, autonomous AI systems, and resilient software architecture.
                    </p>

                    <a
                      href={authorLinkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 pt-3 border-t border-line/60 flex items-center justify-between text-xs font-semibold text-ink hover:text-[#0A66C2] transition-colors group"
                      title="Connect with Yash Prajapati on LinkedIn"
                    >
                      <span className="flex items-center gap-1.5">
                        <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                        <span>Connect on LinkedIn</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-[#0A66C2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles Strip */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-line">
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <div>
                  <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] font-semibold text-muted block mb-1">
                    Related
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink">
                    Continue reading.
                  </h3>
                </div>
                <Link
                  href="/blog"
                  className="text-xs sm:text-[12px] uppercase tracking-[0.14em] font-semibold text-muted hover:text-ink transition-colors inline-flex items-center gap-1"
                >
                  All articles <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {relatedPosts.map((related) => (
                  <Link key={related.slug} href={`/blog/${related.slug}`} data-cursor="read" className="group block">
                    <div className="quiet-card rounded-[22px] sm:rounded-[24px] overflow-hidden border border-line bg-card hover:border-[#cfcbc1] transition-all hover:-translate-y-1">
                      <div className="h-40 sm:h-44 w-full relative overflow-hidden bg-neutral-200">
                        <img
                          src={related.imageUrl}
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded-pill text-ink border border-line">
                            {related.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 sm:p-6">
                        <h4 className="text-base sm:text-lg font-bold tracking-tight text-ink group-hover:text-neutral-900 transition-colors mb-2">
                          {related.title}
                        </h4>
                        <p className="text-xs text-muted line-clamp-2 leading-relaxed font-light">
                          {related.summary}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-14 sm:mt-20 p-6 sm:p-10 lg:p-12 rounded-[28px] sm:rounded-[32px] bg-[#121212] text-[#F4F2EE] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            <div>
              <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.16em] font-semibold text-[#C9B99A] block mb-2">
                WORK WITH US
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-white">
                Ready to automate your workflows?
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A59E] font-light">
                Speak directly with an AI architect. No sales pitch, just an honest systems evaluation.
              </p>
            </div>
            <Magnetic>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#F4F2EE] text-[#121212] font-semibold text-xs sm:text-sm hover:bg-white transition-all shadow-md flex-shrink-0 min-h-[44px]"
              >
                <span>Schedule evaluation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </article>
    </>
  );
}
