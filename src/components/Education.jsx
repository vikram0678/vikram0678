import React from 'react';
import { education, hackathons, spokenLanguages } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 max-w-[1160px] mx-auto space-y-12">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-8">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold mb-2">
            <span className="font-mono text-[var(--accent)] mr-1.5">05</span>
            Education &amp; Community
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--text)]">
            Building the foundations.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
          Computer engineering academic pathway, strengthened through rigorous coursework, hands-on architectures, and national hackathons.
        </p>
      </div>

      {/* Education 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {education.map((item, idx) => (
          <article
            key={idx}
            className="p-6 sm:p-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-3 hover:border-[var(--accent)] transition-colors"
          >
            <span className="font-mono text-xs text-[var(--subtle)] block">
              {item.period}
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text)] tracking-tight">
              {item.degree}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
              {item.institution}
              <br />
              {item.location}
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-semibold">
                {item.gpa}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* National Hackathons */}
      <div className="p-6 sm:p-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
          National Engineering Hackathons
        </p>
        <div className="flex flex-wrap gap-2.5">
          {hackathons.map((hack, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] font-sans text-xs font-semibold hover:border-[var(--accent)] transition-all"
            >
              {hack}
            </span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="p-6 sm:p-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
          Spoken Languages
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {spokenLanguages.map((lang, idx) => (
            <span
              key={idx}
              className="px-3.5 py-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] font-sans text-xs font-semibold"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

