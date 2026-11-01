'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Clock, MapPin, CheckCircle, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { FadeUp } from '@/components/ui/FadeUp';
import { Magnetic } from '@/components/ui/Magnetic';
import { submitContactAction, ContactActionResult } from '@/app/actions/contact';
import { siteConfig } from '@/data/siteData';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '@/components/ui/BrandIcons';

const serviceOptions = [
  'AI Automation',
  'Web Applications',
  'Cloud & DevOps',
  'SEO & Authority',
  'Digital Marketing',
];

export default function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>(['AI Automation']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ContactActionResult | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get('name') as string) || '';
    const email = (formData.get('email') as string) || '';
    const company = (formData.get('company') as string) || '';
    const message = (formData.get('message') as string) || '';
    const services = selectedServices.join(', ');

    formData.delete('services');
    selectedServices.forEach((s) => formData.append('services', s));

    const res = await submitContactAction(null, formData);
    setIsSubmitting(false);
    setResult(res);
  };

  return (
    <div className="min-h-screen bg-bg text-ink pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT COLUMN: CONTACT DETAILS & EDITORIAL */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="quiet-tag mb-3">Contact Studio</div>
              <h1 className="text-[clamp(2.25rem,4vw+0.5rem,4.5rem)] font-bold tracking-tight text-ink mb-4 sm:mb-6 leading-[1.02] pb-2">
                Let&apos;s start a conversation.
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted font-light leading-relaxed mb-8 sm:mb-10">
                Whether you need autonomous backend workflows, an intelligent IVR scheduling system, or custom enterprise web applications—we are here to engineer it cleanly.
              </p>

              {/* Direct Touchpoints */}
              <div className="space-y-5 sm:space-y-6 pb-8 sm:pb-10 border-b border-line">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-muted mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted block font-semibold">Email</span>
                    <a
                      href="mailto:contact@anvayaautomation.com"
                      className="text-sm sm:text-base font-bold text-ink hover:underline"
                    >
                      contact@anvayaautomation.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-muted mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted block font-semibold">Direct Phones</span>
                    <div className="space-y-1">
                      <a href="tel:+919313220796" className="text-sm sm:text-base font-bold text-ink block hover:underline">
                        +91 9313220796
                      </a>
                      <a href="tel:+919624865617" className="text-sm sm:text-base font-bold text-ink block hover:underline">
                        +91 9624865617
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-muted mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted block font-semibold">Hours</span>
                    <span className="text-xs sm:text-sm md:text-base text-ink font-medium">
                      Monday – Saturday, 10:00 AM – 7:00 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-muted mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted block font-semibold">Location</span>
                    <span className="text-xs sm:text-sm md:text-base text-ink font-light">
                      Ahmedabad, Gujarat, India (Partnering with global clients)
                    </span>
                  </div>
                </div>

                {/* Official Social Channels Touchpoint */}
                <div className="flex items-start gap-4 pt-1">
                  <Sparkles className="w-5 h-5 text-champagne mt-1 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted block font-semibold">Social Profiles</span>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <a
                        href={siteConfig.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-card hover:border-[#8C7A5D] hover:bg-white text-xs font-semibold text-ink hover:text-[#8C7A5D] transition-all duration-300 shadow-2xs hover:scale-102"
                        title="Follow @anvayaautomation on Instagram"
                        aria-label="Instagram Profile"
                      >
                        <InstagramIcon className="w-3.5 h-3.5 text-[#8C7A5D] group-hover:scale-110 transition-transform" />
                        <span>Instagram</span>
                      </a>
                      <a
                        href={siteConfig.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-card hover:border-[#8C7A5D] hover:bg-white text-xs font-semibold text-ink hover:text-[#8C7A5D] transition-all duration-300 shadow-2xs hover:scale-102"
                        title="Visit ANVAYA AUTOMATION on Facebook"
                        aria-label="Facebook Profile"
                      >
                        <FacebookIcon className="w-3.5 h-3.5 text-[#8C7A5D] group-hover:scale-110 transition-transform" />
                        <span>Facebook</span>
                      </a>
                      <a
                        href={siteConfig.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-card hover:border-[#8C7A5D] hover:bg-white text-xs font-semibold text-ink hover:text-[#8C7A5D] transition-all duration-300 shadow-2xs hover:scale-102"
                        title="Connect on LinkedIn"
                        aria-label="LinkedIn Profile"
                      >
                        <LinkedInIcon className="w-3.5 h-3.5 text-[#8C7A5D] group-hover:scale-110 transition-transform" />
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-6 sm:pt-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://wa.me/919313220796"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-line bg-card hover:border-ink text-xs sm:text-sm font-semibold transition-colors min-h-[44px] flex-1 sm:flex-initial"
                  >
                    <MessageSquare className="w-4 h-4 text-champagne" />
                    <span>Chat on WhatsApp (+91 9313220796)</span>
                  </a>

                  {/* Social Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-line bg-card hover:border-[#8C7A5D] hover:bg-white text-ink hover:text-[#8C7A5D] transition-all duration-300 shadow-2xs hover:scale-105 active:scale-95 group"
                      aria-label="Follow Anvaya Automation on Instagram"
                      title="Follow @anvayaautomation on Instagram"
                    >
                      <InstagramIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
                    </a>

                    <a
                      href={siteConfig.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-line bg-card hover:border-[#8C7A5D] hover:bg-white text-ink hover:text-[#8C7A5D] transition-all duration-300 shadow-2xs hover:scale-105 active:scale-95 group"
                      aria-label="Connect with Anvaya Automation on Facebook"
                      title="Connect on Facebook"
                    >
                      <FacebookIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
                    </a>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-[20px] bg-white/70 border border-line text-xs sm:text-sm text-muted leading-relaxed mt-4">
                  <strong className="text-ink block mb-1 font-bold">Our Response Commitment</strong>
                  Talk directly with the people who build, decide, and deliver. No sales reps, no automated follow-ups—just real conversations with our owner, decision-makers, or engineers.
                </div>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE FORM */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <div className="quiet-card rounded-[28px] sm:rounded-[32px] p-6 sm:p-10 lg:p-12 border border-line bg-card shadow-sm">
                {result?.success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 sm:py-12"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface border border-line flex items-center justify-center text-ink mx-auto mb-5 sm:mb-6">
                      <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-champagne" />
                    </div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink mb-2 sm:mb-3">
                      Inquiry Transmitted
                    </h3>
                    <p className="text-sm sm:text-base text-muted max-w-md mx-auto leading-relaxed mb-6 sm:mb-8 font-light">
                      {result.message}
                    </p>
                    <button
                      onClick={() => setResult(null)}
                      className="px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-ink text-ivory hover:bg-neutral-800 transition-colors min-h-[44px]"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                    {result?.success === false && (
                      <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                        {result.message}
                      </div>
                    )}

                    {/* Name Field */}
                    <div>
                      <label className="block text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-semibold mb-2">
                        Your Full Name *
                      </label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="e.g. Vikram Sethi"
                        className="w-full bg-white border border-line rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors min-h-[44px]"
                      />
                      {result?.errors?.name && (
                        <p className="text-xs text-red-600 mt-1">{result.errors.name[0]}</p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-semibold mb-2">
                        Work Email *
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="e.g. vikram@company.com"
                        className="w-full bg-white border border-line rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors min-h-[44px]"
                      />
                      {result?.errors?.email && (
                        <p className="text-xs text-red-600 mt-1">{result.errors.email[0]}</p>
                      )}
                    </div>

                    {/* Company / Website Field */}
                    <div>
                      <label className="block text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-semibold mb-2">
                        Company or Website (Optional)
                      </label>
                      <input
                        name="company"
                        type="text"
                        placeholder="e.g. Acme Corp / acme.com"
                        className="w-full bg-white border border-line rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors min-h-[44px]"
                      />
                    </div>

                    {/* Service Selection Pills */}
                    <div>
                      <label className="block text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-semibold mb-2.5 sm:mb-3">
                        I&apos;m interested in *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {serviceOptions.map((service) => {
                          const isSelected = selectedServices.includes(service);
                          return (
                            <button
                              type="button"
                              key={service}
                              onClick={() => toggleService(service)}
                              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-pill text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all select-none min-h-[40px] ${
                                isSelected
                                  ? 'bg-ink text-ivory border border-ink shadow-sm'
                                  : 'bg-white border border-line text-ink hover:border-ink'
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                      {result?.errors?.services && (
                        <p className="text-xs text-red-600 mt-1">{result.errors.services[0]}</p>
                      )}
                    </div>

                    {/* Message Area */}
                    <div>
                      <label className="block text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-muted font-semibold mb-2">
                        Tell us about your project *
                      </label>
                      <textarea
                        required
                        name="message"
                        rows={4}
                        placeholder="Brief overview of your operational bottleneck or goals..."
                        className="w-full bg-white border border-line rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors resize-none"
                      />
                      {result?.errors?.message && (
                        <p className="text-xs text-red-600 mt-1">{result.errors.message[0]}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Magnetic>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto bg-ink text-ivory hover:bg-neutral-800 transition-all px-8 sm:px-9 py-3.5 sm:py-4 rounded-pill font-semibold text-xs sm:text-sm shadow-md disabled:opacity-50 min-h-[46px] inline-flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Transmitting...</span>
                            </>
                          ) : (
                            <>
                              <span>Send inquiry</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </div>
  );
}
