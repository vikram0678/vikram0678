import React from 'react';
import { proofMetrics } from '../data/portfolioData';
import CountUp from './ui/CountUp';

const ProofStrip = () => {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface)] transition-colors duration-200" aria-label="Quantitative engineering proof">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {proofMetrics.map((item, idx) => (
            <div
              key={idx}
              className="py-6 px-4 first:pl-0 last:pr-0 transition-colors duration-150 hover:bg-[var(--accent-soft)] group"
            >
              <div className="font-display font-bold text-2xl sm:text-3xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                <CountUp value={item.value} duration={1100} delay={idx * 130} />
              </div>
              <div className="text-xs sm:text-[13px] text-[var(--muted)] font-sans font-medium mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofStrip;

