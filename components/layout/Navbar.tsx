'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/data/siteData';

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
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none py-5 md:py-6"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="pointer-events-auto flex-1 flex justify-start">
              <Link
                href="/"
                className="font-bold text-[24px] sm:text-[26px] lg:text-[28px] tracking-[-0.03em] leading-none text-ink hover:opacity-85 transition-all select-none whitespace-nowrap inline-flex items-center"
              >
                Anvaya Automation
              </Link>
            </div>

            {/* Desktop Floating Pill Navbar */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-2 lg:gap-3 bg-surface/90 backdrop-blur-md border border-line rounded-pill p-2 shadow-[0_4px_24px_rgba(0,0,0,0.04)] pointer-events-auto"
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
                    className={`relative px-5 lg:px-6 py-2.5 text-[14px] font-semibold rounded-pill transition-colors duration-200 select-none whitespace-nowrap ${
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

            {/* Top Right: Empty on desktop to keep navigation pill centered; mobile keeps subtle icon */}
            <div className="flex-1 flex justify-end items-center pointer-events-auto">
              <button
                onClick={() => setSidebarOpen(true)}
                className="flex md:hidden p-2.5 rounded-full border border-line bg-surface/90 text-ink shadow-xs"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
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
            className="fixed top-5 right-6 md:right-12 z-50 pointer-events-auto"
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
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Sidebar Pane: Deep Luxury Charcoal with Ivory & Champagne Typography */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[420px] bg-[#141414] text-ivory border-l border-white/10 p-8 sm:p-10 flex flex-col justify-between shadow-[0_0_80px_rgba(0,0,0,0.6)] overflow-y-auto"
            >
              {/* Sidebar Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-bold text-xl tracking-tight text-ivory">
                    {siteConfig.name}
                  </span>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2.5 rounded-full border border-white/15 text-white/80 hover:bg-white hover:text-black transition-colors"
                    aria-label="Close sidebar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Directory Navigation */}
                <div className="py-8 space-y-4">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-champagne block mb-4">
                    Studio Directory
                  </span>
                  {navLinks.map((link, idx) => {
                    const isActive =
                      link.href === '/'
                        ? pathname === '/'
                        : pathname.startsWith(link.href);

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.3 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`group flex items-center justify-between py-2.5 text-2xl font-bold tracking-tight transition-all ${
                            isActive
                              ? 'text-white'
                              : 'text-[#A8A49B] hover:text-white hover:translate-x-1'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-champagne inline-block" />
                            )}
                            {link.label}
                          </span>
                          <ArrowUpRight
                            className={`w-4 h-4 text-champagne transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar Footer Touchpoints */}
              <div className="pt-6 border-t border-white/10 space-y-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-champagne block mb-1.5">
                    Direct Contact
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-semibold text-white hover:text-champagne transition-colors block"
                  >
                    {siteConfig.email}
                  </a>
                  <div className="text-xs text-[#A8A49B] mt-1.5 space-y-0.5">
                    <div>+91 9313220796 · +91 9624865617</div>
                    <div>{siteConfig.workingHours}</div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-ivory text-black py-3.5 rounded-pill font-semibold text-sm hover:bg-white transition-all shadow-md"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
