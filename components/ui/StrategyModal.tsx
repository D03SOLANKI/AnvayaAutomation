'use client';

import React, { useState, useEffect, useRef, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, ShieldCheck, Loader2, Sparkles, ChevronDown } from 'lucide-react';
import { submitStrategyCallAction, StrategyCallActionResult } from '@/app/actions/contact';

// Global helper to open modal from anywhere in the application
export const openStrategyModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-strategy-modal'));
  }
};

if (typeof window !== 'undefined') {
  (window as any).openStrategyModal = openStrategyModal;
}

const serviceOptions = [
  'AI Automation & Workflows',
  'Custom Web Applications',
  'Mobile App Development',
  'Cloud Infrastructure & DevOps',
  'Growth Marketing & SEO Systems',
  'Autonomous AI Agent Workflows',
];

export const StrategyModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState<StrategyCallActionResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  // Listen for custom trigger event
  useEffect(() => {
    const handleOpen = () => {
      setResult(null);
      setIsOpen(true);
    };

    window.addEventListener('open-strategy-modal', handleOpen);
    (window as any).openStrategyModal = handleOpen;
    (window as any).closeStrategyModal = handleClose;

    return () => {
      window.removeEventListener('open-strategy-modal', handleOpen);
      delete (window as any).openStrategyModal;
      delete (window as any).closeStrategyModal;
    };
  }, []);

  // Polite auto-trigger: timed & exit intent
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check if user already dismissed or booked in this session
    const isDismissed = sessionStorage.getItem('anvaya_strategy_modal_dismissed');
    if (isDismissed) return;

    // 1. Timed trigger: after 28 seconds of browsing
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('anvaya_strategy_modal_dismissed')) {
        setIsOpen(true);
      }
    }, 28000);

    // 2. Exit intent trigger (desktop only, when mouse leaves viewport near top)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !sessionStorage.getItem('anvaya_strategy_modal_dismissed')) {
        setIsOpen(true);
      }
    };

    // Wait at least 8 seconds before attaching exit intent to avoid premature triggers
    const exitIntentTimer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearTimeout(exitIntentTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Body scroll lock & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('anvaya_strategy_modal_dismissed', 'true');
    setTimeout(() => {
      setResult(null);
      if (formRef.current) formRef.current.reset();
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await submitStrategyCallAction(null, formData);
      setResult(res);
      if (res.success) {
        sessionStorage.setItem('anvaya_strategy_modal_dismissed', 'true');
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="strategy-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Subtle warm backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Luxury Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[530px] bg-[#FAF8F5] text-ink border border-[#E7E2DA] rounded-[28px] sm:rounded-[32px] p-6 sm:p-9 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.28)] overflow-hidden my-auto pointer-events-auto"
          >
            {/* Top Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-white border border-[#E5DFD5] text-muted hover:text-ink hover:bg-neutral-100 flex items-center justify-center transition-all shadow-xs active:scale-95 z-10"
              aria-label="Close strategy session modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Success State */}
            {result?.success ? (
              <div className="py-8 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#121212] text-[#C9B99A] flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-7 h-7 text-[#C9B99A]" />
                </div>
                <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink mb-2">
                  Session Requested
                </h3>
                <p className="text-xs sm:text-sm text-muted font-normal leading-relaxed max-w-sm mx-auto mb-6">
                  Thank you! Yash Prajapati &amp; our technical team will review your requirements and reach out via WhatsApp/Email within 24 hours to confirm your 30-minute calendar slot.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-pill bg-[#121212] hover:bg-black text-[#FAF8F5] font-semibold text-xs sm:text-sm transition-all shadow-sm active:scale-95"
                >
                  <span>Return to website</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9B99A]" />
                </button>
              </div>
            ) : (
              /* Modal Content & Form */
              <div>
                {/* Free Badge Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E2DA] text-[11px] sm:text-[12px] font-semibold tracking-wide text-ink mb-4 sm:mb-5 shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8C7A5D] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8C7A5D]" />
                  </span>
                  <span>Free · 30 Minutes · No Pitch</span>
                </div>

                {/* Headline: Obsidian with Champagne Gold Accent */}
                <h2
                  id="strategy-modal-title"
                  className="text-[24px] sm:text-[30px] font-bold tracking-[-0.03em] text-[#121212] leading-[1.14] mb-2 sm:mb-2.5"
                >
                  Book a{' '}
                  <span className="bg-gradient-to-r from-[#8C7A5D] via-[#B89B6C] to-[#8C7A5D] bg-clip-text text-transparent">
                    Strategy Call
                  </span>
                  <span className="block mt-0.5 sm:mt-1 font-semibold text-[20px] sm:text-[23px] text-[#121212]/90">
                    — It&apos;s 100% Free
                  </span>
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-[13px] text-[#6F6B63] font-normal leading-relaxed mb-5 sm:mb-6">
                  Tell us where you&apos;re stuck. We&apos;ll map out the exact automation that fixes it — live, on the call.
                </p>

                {/* Validation Error Banner */}
                {result && !result.success && (
                  <div className="mb-4 p-3 rounded-[12px] bg-red-500/10 border border-red-500/20 text-red-600 text-xs">
                    {result.message}
                  </div>
                )}

                {/* Booking Form */}
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#121212] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="modal-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 sm:py-3 rounded-[14px] bg-white border border-[#E2DDD5] text-ink text-xs sm:text-sm placeholder:text-[#A8A39A] focus:outline-none focus:border-[#8C7A5D] focus:ring-2 focus:ring-[#8C7A5D]/20 transition-all shadow-xs"
                    />
                  </div>

                  {/* WhatsApp + Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                    <div>
                      <label
                        htmlFor="modal-whatsapp"
                        className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#121212] mb-1.5"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        id="modal-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 sm:py-3 rounded-[14px] bg-white border border-[#E2DDD5] text-ink text-xs sm:text-sm placeholder:text-[#A8A39A] focus:outline-none focus:border-[#8C7A5D] focus:ring-2 focus:ring-[#8C7A5D]/20 transition-all shadow-xs"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="modal-email"
                        className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#121212] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="modal-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 sm:py-3 rounded-[14px] bg-white border border-[#E2DDD5] text-ink text-xs sm:text-sm placeholder:text-[#A8A39A] focus:outline-none focus:border-[#8C7A5D] focus:ring-2 focus:ring-[#8C7A5D]/20 transition-all shadow-xs"
                      />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label
                      htmlFor="modal-service"
                      className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#121212] mb-1.5"
                    >
                      I Need Automation For
                    </label>
                    <div className="relative">
                      <select
                        id="modal-service"
                        name="service"
                        required
                        defaultValue=""
                        className="w-full appearance-none px-4 py-2.5 sm:py-3 rounded-[14px] bg-white border border-[#E2DDD5] text-ink text-xs sm:text-sm focus:outline-none focus:border-[#8C7A5D] focus:ring-2 focus:ring-[#8C7A5D]/20 transition-all shadow-xs pr-10 cursor-pointer"
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                    </div>
                  </div>

                  {/* CTA Submit Button */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full mt-2 py-3.5 sm:py-4 px-6 rounded-pill bg-[#121212] hover:bg-black text-[#FAF8F5] font-semibold text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex items-center justify-center gap-2 group active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#C9B99A]" />
                        <span>Reserving session...</span>
                      </>
                    ) : (
                      <>
                        <span>Book My Free Strategy Call</span>
                        <ArrowRight className="w-4 h-4 text-[#C9B99A] group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  {/* Trust Microcopy */}
                  <p className="text-center text-[10.5px] sm:text-[11.5px] text-muted font-normal pt-1.5 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8C7A5D]" />
                    <span>No spam. No commitments. We&apos;ll reach out within 24 hours.</span>
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default StrategyModal;
