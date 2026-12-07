import React from 'react';
import { engineeringPrinciples } from '../data/portfolioData';

const EngineeringPrinciples = () => {
  return (
    <section className="py-20 px-6 max-w-[1160px] mx-auto space-y-10">
      {/* Section Head */}
      <div className="border-b border-[var(--line)] pb-6">
        <p className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold mb-2">
          <span className="font-mono text-[var(--accent)] mr-1.5">04</span>
          Engineering Principles
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text)]">
          How I think about building.
        </h2>
      </div>

      {/* 3 Principles Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {engineeringPrinciples.map((p, idx) => (
          <article
            key={idx}
            className="p-6 sm:p-7 rounded-2xl border border-[var(--line)] bg-gradient-to-b from-[var(--surface)] to-[var(--surface-2)]/40 space-y-3 hover:border-[var(--accent)] hover:-translate-y-1 transition-all duration-200 shadow-xs"
          >
            <span className="font-mono text-xs text-[var(--accent)] font-bold tracking-wider">
              {p.num}
            </span>
            <h3 className="font-display font-bold text-lg text-[var(--text)] tracking-tight">
              {p.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text)]/80 leading-relaxed font-normal">
              {p.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EngineeringPrinciples;

