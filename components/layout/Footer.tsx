'use client';

import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/data/siteData';
import { ArrowRight, Phone, Mail, MessageSquare } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '@/components/ui/BrandIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-ivory pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10 relative overflow-hidden">
      {/* Background Pearl Sphere Glow: Behind content */}
      <div
        className="pearl-orb absolute -right-20 -bottom-32 pointer-events-none select-none z-0"
        style={{
          width: '580px',
          height: '580px',
          opacity: 0.15,
          boxShadow: 'none',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* 12-Column Balanced Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-16 border-b border-white/10 items-start">
          {/* Left Column (5 cols): Heading, Direct Inquiry & Social Media */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5 sm:gap-3 group mb-2">
              <img
                src="/logos/anvaya-emblem-gold-obsidian.png"
                alt="Anvaya Automation Logo"
                className="h-9 sm:h-11 lg:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ivory">
                Anvaya Automation
              </span>
            </Link>
            <h3 className="text-[clamp(2rem,3.4vw+0.25rem,3.75rem)] font-bold tracking-tight leading-[1.04] max-w-md">
              Let&apos;s build what&apos;s next.
            </h3>
            <p className="text-sm sm:text-base text-[#A8A49B] font-light max-w-sm leading-relaxed">
              Quiet luxury AI automation, custom software engineering, and compound growth infrastructure composed into one seamless studio.
            </p>

            {/* Inquiry CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ivory text-ink px-5 sm:px-6 py-2.5 sm:py-3 rounded-pill text-xs sm:text-sm font-semibold tracking-wide hover:bg-white transition-all shadow-sm min-h-[42px]"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 text-ivory px-4 sm:px-5 py-2.5 sm:py-3 rounded-pill text-xs sm:text-sm font-medium hover:border-white transition-all min-h-[42px]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-champagne" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-2 flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#827D74] font-medium mr-1 select-none">
                Follow Studio
              </span>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Anvaya Automation on Instagram"
                title="Instagram (@anvayaautomation)"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
              >
                <InstagramIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Anvaya Automation on Facebook"
                title="Facebook"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
              >
                <FacebookIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Anvaya Automation on LinkedIn"
                title="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
              >
                <LinkedInIcon className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Right Columns (7 cols): Balanced 3-column navigation */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 text-[13px] text-[#A8A49B] leading-relaxed">
            {/* Column 1: Services */}
            <div>
              <span className="text-ivory font-semibold text-sm block mb-3.5 tracking-tight">
                Services
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/services/ai-automation" className="hover:text-ivory transition-colors">
                    AI Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services/web-applications" className="hover:text-ivory transition-colors">
                    Web Applications
                  </Link>
                </li>
                <li>
                  <Link href="/services/cloud-infrastructure" className="hover:text-ivory transition-colors">
                    Cloud Infrastructure
                  </Link>
                </li>
                <li>
                  <Link href="/services/seo" className="hover:text-ivory transition-colors">
                    SEO Services
                  </Link>
                </li>
                <li>
                  <Link href="/services/digital-marketing" className="hover:text-ivory transition-colors">
                    Digital Marketing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Studio / Company */}
            <div>
              <span className="text-ivory font-semibold text-sm block mb-3.5 tracking-tight">
                Company
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="hover:text-ivory transition-colors">
                    About Studio
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-ivory transition-colors">
                    Projects &amp; Work
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-ivory transition-colors">
                    Dispatches &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ivory transition-colors">
                    Contact Studio
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-ivory transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-ivory transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contacts & Hours */}
            <div className="col-span-2 sm:col-span-1">
              <span className="text-ivory font-semibold text-sm block mb-3.5 tracking-tight">
                Direct Touchpoints
              </span>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="mailto:contact@anvayaautomation.com"
                    className="hover:text-ivory transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-3.5 h-3.5 text-champagne" />
                    <span>contact@anvayaautomation.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919313220796"
                    className="hover:text-ivory transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-champagne" />
                    <span>+91 9313220796</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919624865617"
                    className="hover:text-ivory transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-champagne" />
                    <span>+91 9624865617</span>
                  </a>
                </li>
                <li className="pt-2 text-xs text-[#827D74]">
                  {siteConfig.workingHours}
                </li>
                <li className="pt-3 border-t border-white/10">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#827D74] block font-semibold mb-2">
                    Social Presence
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      title="Follow on Instagram (@anvayaautomation)"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={siteConfig.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      title="Follow on Facebook"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="Connect on LinkedIn"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] text-[#A8A49B] hover:text-ivory hover:border-[#C9B99A] hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 hover:scale-105"
                    >
                      <LinkedInIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Brand Watermark: ANVAYA on Line 1, AUTOMATION on Line 2 */}
        <div className="select-none text-left overflow-hidden pt-10 sm:pt-12 pb-5 sm:pb-6 border-b border-white/5">
          <div className="font-bold tracking-tight uppercase leading-[0.88] text-[#222222] text-[clamp(2.5rem,8.5vw,110px)] space-y-1">
            <div className="tracking-tight text-[#222222]">ANVAYA</div>
            <div className="tracking-tight text-[#222222]">AUTOMATION</div>
          </div>
        </div>

        {/* Bottom copyright, social channels, and legal line */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#827D74] font-medium tracking-wide gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/logos/anvaya-emblem-gold-obsidian.png" alt="Anvaya Logo" className="w-4 h-4 object-contain opacity-75" />
            <span>© {new Date().getFullYear()} Anvaya Automation. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#827D74] hover:text-[#C9B99A] transition-colors p-1"
              title="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#827D74] hover:text-[#C9B99A] transition-colors p-1"
              title="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#827D74] hover:text-[#C9B99A] transition-colors p-1"
              title="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <Link href="/privacy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms of Service
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-ivory transition-colors">
              contact@anvayaautomation.com
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
