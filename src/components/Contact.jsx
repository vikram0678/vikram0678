import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 max-w-[1160px] mx-auto">
      <div className="relative rounded-3xl border border-[var(--line)] bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[color-mix(in_srgb,var(--accent)_12%,var(--surface))] p-8 sm:p-14 lg:p-20 text-center space-y-6 overflow-hidden shadow-[var(--shadow)] dark:shadow-[0_20px_60px_rgba(109,75,209,0.15)]">
        {/* Decorative inner frame */}
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[var(--line)] opacity-60" />

        <p className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold">
          <span className="font-mono text-[var(--accent)] mr-1.5">06</span>
          Start a Conversation
        </p>

        <h2 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text)] max-w-2xl mx-auto leading-[1.12]">
          Have a meaningful problem to solve?
        </h2>

        <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl mx-auto leading-relaxed font-normal">
          I’m interested in Software Engineer, Backend Engineer, and AI Systems roles (Graduating 2027 &middot; Open to Internships, Co-ops & Full-Time Remote) where I can build dependable architectures with a team that values engineering rigor.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <a
            href={personalInfo.socials.email}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--text)] text-[var(--bg)] font-bold text-sm hover:bg-[#6d4bd1] dark:hover:bg-violet-600 hover:text-white transition-all transform hover:-translate-y-0.5 cursor-pointer shadow-md"
          >
            <span>Email Vikram</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-semibold text-sm hover:border-[var(--accent)] transition-all transform hover:-translate-y-0.5 cursor-pointer shadow-2xs"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-500 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 opacity-75" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <a
            href={`tel:${personalInfo.tel}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] font-semibold text-sm hover:border-[var(--accent)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Call {personalInfo.phone}</span>
          </a>
        </div>

        <p className="pt-4 font-mono text-xs text-[var(--subtle)]">
          {personalInfo.location} &middot; {personalInfo.relocation}
        </p>
      </div>
    </section>
  );
};

export default Contact;
