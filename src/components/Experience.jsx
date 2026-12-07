import React from 'react';
import { experience } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 px-6 max-w-[1160px] mx-auto space-y-12">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-8">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold mb-2">
            <span className="font-mono text-[var(--accent)] mr-1.5">03</span>
            Experience
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--text)]">
            Engineering with real constraints.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
          Production telemetry, database query optimization, and structured LLM data transformation workflows.
        </p>
      </div>

      {/* Experience Timeline Item */}
      <div className="space-y-6">
        {experience.map((item, idx) => (
          <article
            key={idx}
            className="p-7 sm:p-9 rounded-2xl border border-[var(--line)] bg-[var(--surface)] grid grid-cols-1 md:grid-cols-12 gap-8 items-start hover:border-[var(--accent)] transition-colors duration-200"
          >
            {/* Left metadata */}
            <div className="md:col-span-4 space-y-2">
              <div className="font-mono text-xs text-[var(--subtle)] uppercase tracking-wider">
                {item.period}
              </div>
              <div className="font-mono text-xs text-[var(--accent)] font-semibold">
                {item.location}
              </div>
            </div>

            {/* Right Details */}
            <div className="md:col-span-8 space-y-4">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text)] tracking-tight">
                  {item.role}
                </h3>
                <div className="font-sans font-semibold text-sm text-[var(--accent)] mt-0.5">
                  {item.company}
                </div>
              </div>

              <ul className="space-y-3.5 text-sm text-[var(--text)]/85 leading-relaxed list-disc pl-5 font-normal">
                {item.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="pl-1 marker:text-[var(--accent)]">
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--line)] font-mono text-[11px]">
                {item.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)]/80 font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;

