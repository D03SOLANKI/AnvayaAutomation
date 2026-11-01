'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/siteData';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '@/components/ui/BrandIcons';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      // Navbar is only visible at the very top of the page (scrollY <= 20)
      setIsScrolled(window.scrollY > 20);
    };

    setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  // Navbar is strictly visible ONLY at the very top of the page
  const isNavbarVisible = !isScrolled;

  return (
    <>
      {/* Main Navbar Header: Visible ONLY at the top of the page. Hidden completely on scroll. */}
      <motion.header
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: isNavbarVisible ? 0 : -120,
          opacity: isNavbarVisible ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none py-4 sm:py-5 lg:py-6"
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative">
          <div className="flex items-center justify-between">
            {/* Logo: flex-shrink-0 to guarantee it never collapses or overlaps */}
            <div className="pointer-events-auto flex-shrink-0 z-10">
              <Link
                href="/"
                className="group font-bold text-[19px] sm:text-[21px] xl:text-[23px] tracking-[-0.03em] leading-none text-ink hover:opacity-85 transition-all select-none whitespace-nowrap inline-flex items-center gap-2.5 sm:gap-3"
              >
                <img
                  src="/logos/anvaya-emblem-gold-obsidian.png"
                  alt="Anvaya Automation Logo"
                  className="h-9 sm:h-10 xl:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span>Anvaya Automation</span>
              </Link>
            </div>

            {/* Desktop Floating Pill Navbar: Dead-center anchored to the exact 50% viewport/container center */}
            <nav
              aria-label="Primary Navigation"
              className="hidden min-[1150px]:flex items-center gap-1 xl:gap-2 bg-surface/90 backdrop-blur-md border border-line rounded-pill p-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] pointer-events-auto absolute left-1/2 -translate-x-1/2 z-10"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 xl:px-5 py-2 xl:py-2.5 text-[13px] xl:text-[14px] font-semibold rounded-pill transition-colors duration-200 select-none whitespace-nowrap ${
                      isActive ? 'text-ivory' : 'text-ink hover:text-neutral-900'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navActive"
                        className="absolute inset-0 bg-ink rounded-pill z-0"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Top Right: Clean Action Button on Desktop, Hamburger on Mobile/Tablet */}
            <div className="flex items-center justify-end pointer-events-auto">
              {/* Mobile / Tablet Menu Button */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="flex min-[1150px]:hidden p-2.5 rounded-full border border-line bg-surface/90 text-ink shadow-xs hover:bg-ink hover:text-ivory transition-colors active:scale-95"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Desktop Quick Contact Pill to balance the layout */}
              <div className="hidden min-[1150px]:flex items-center">
                <Link
                  href="/contact"
                  className="text-xs xl:text-sm font-semibold tracking-wide text-ink border border-line hover:border-ink/50 bg-surface/80 hover:bg-surface px-4 xl:px-5 py-2 xl:py-2.5 rounded-pill transition-all inline-flex items-center gap-1.5 shadow-xs"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Floating Three-Line Button: Appears strictly when scrolled down */}
      <AnimatePresence>
        {isScrolled && !sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-4 sm:top-5 right-5 sm:right-8 lg:right-12 z-50 pointer-events-auto"
          >
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-3 rounded-full border border-line bg-surface/95 backdrop-blur-xl text-ink hover:bg-ink hover:text-ivory transition-all shadow-md flex items-center justify-center active:scale-95"
              aria-label="Open navigation sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three-Line Slide-out Sidebar Drawer: Luxury Obsidian & Champagne Palette */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop: Clean subtle blur with soft tint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Sidebar Pane: Clean Alabaster / Warm Porcelain Studio Drawer */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[380px] bg-[#FAF8F5] text-ink border-l border-border p-6 sm:p-10 flex flex-col justify-between shadow-[0_10px_60px_rgba(0,0,0,0.12)] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-border/80">
                <Link
                  href="/"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2.5 font-bold text-[20px] sm:text-[22px] tracking-[-0.03em] leading-tight text-ink hover:opacity-85 transition-opacity"
                >
                  <img
                    src="/logos/anvaya-emblem-gold-obsidian.png"
                    alt="Anvaya Automation Logo"
                    className="h-8 sm:h-9 w-auto object-contain"
                  />
                  <span>{siteConfig.name}</span>
                </Link>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2.5 rounded-full border border-border bg-white text-ink/70 hover:text-ink hover:border-ink/40 transition-all shadow-xs flex-shrink-0"
                  aria-label="Close sidebar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links - Generous, airy, balanced */}
              <div className="py-8 my-auto space-y-2">
                {navLinks.map((link, idx) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`group flex items-center justify-between py-3 px-4 rounded-pill transition-all duration-200 ${
                          isActive
                            ? 'bg-black/[0.06] border border-black/[0.08] text-ink shadow-xs'
                            : 'text-[#6F6B63] hover:text-ink hover:bg-black/[0.03] hover:translate-x-1'
                        }`}
                      >
                        <span className="text-[22px] sm:text-[24px] font-bold tracking-[-0.03em]">
                          {link.label}
                        </span>

                        <ArrowUpRight
                          className={`w-4 h-4 transition-all duration-200 ${
                            isActive
                              ? 'text-ink opacity-100 translate-x-0'
                              : 'text-neutral-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-ink'
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Drawer Social Touchpoints */}
              <div className="pt-6 pb-2 border-t border-border/80 flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted">
                  Follow
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full border border-border bg-white text-ink/70 hover:text-ink hover:border-[#8C7A5D] flex items-center justify-center transition-all shadow-2xs"
                    title="Follow on Instagram"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-full border border-border bg-white text-ink/70 hover:text-ink hover:border-[#8C7A5D] flex items-center justify-center transition-all shadow-2xs"
                    title="Connect on Facebook"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full border border-border bg-white text-ink/70 hover:text-ink hover:border-[#8C7A5D] flex items-center justify-center transition-all shadow-2xs"
                    title="Connect on LinkedIn"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-border/40 flex items-center justify-between text-[11px] text-muted">
                <span>© {siteConfig.name}</span>
                <span className="font-mono text-[11px] font-medium text-ink/70">EST. 2026</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
