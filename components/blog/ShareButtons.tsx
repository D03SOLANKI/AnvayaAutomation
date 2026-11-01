'use client';

import React, { useState } from 'react';
import { Copy, Check, Twitter, Linkedin } from 'lucide-react';

interface Props {
  title: string;
  authorLinkedin?: string;
}

export default function ShareButtons({
  title,
  authorLinkedin = 'https://www.linkedin.com/in/yash-prajapati-a82bb8264/',
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof window !== 'undefined') {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback
    }
  };

  const handleTwitter = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(`"${title}" via @AnvayaAutomation`);
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopy}
        aria-label="Copy link"
        className="w-8 h-8 rounded-full border border-[var(--line)] bg-[var(--card)] hover:border-[var(--ink)] flex items-center justify-center text-[var(--mut)] hover:text-[var(--ink)] transition-colors relative"
        title="Copy article link"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-ink" /> : <Copy className="w-3.5 h-3.5" />}
      </button>

      <button
        onClick={handleTwitter}
        aria-label="Share on X / Twitter"
        className="w-8 h-8 rounded-full border border-[var(--line)] bg-[var(--card)] hover:border-[var(--ink)] flex items-center justify-center text-[var(--mut)] hover:text-[var(--ink)] transition-colors"
        title="Share on X"
      >
        <Twitter className="w-3.5 h-3.5" />
      </button>

      <a
        href={authorLinkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with Yash Prajapati on LinkedIn"
        className="w-8 h-8 rounded-full border border-[var(--line)] bg-[var(--card)] hover:border-[#0A66C2] flex items-center justify-center text-[var(--mut)] hover:text-[#0A66C2] transition-colors"
        title="Connect with Yash Prajapati on LinkedIn"
      >
        <Linkedin className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
