import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SpotlightCard from './ui/SpotlightCard';

const FILTER_TABS = [
  { id: 'all', label: 'All disciplines' },
  { id: 'ai', label: 'AI & Machine Learning' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'foundations', label: 'Core & Tooling' },
];

const SKILL_PROJECT_MAP = {
  'FastAPI': 'ChatArchive & VIGIL-FLOOD',
  'Celery': 'ChatArchive',
  'Redis Pub/Sub': 'ChatArchive & VIGIL-FLOOD',
  'Redis': 'ChatArchive & lit-review-agents',
  'Qdrant': 'ChatArchive (< 45ms HNSW)',
  'PostgreSQL': 'ChatArchive & APSCHE (< 50ms)',
  'WebSockets': 'VIGIL-FLOOD',
  'Python · FastAPI': 'ChatArchive & Pydantic-Recovery-Router',
  'Python': 'All 15 Production & ML Systems',
  'LangGraph': 'lit-review-agents',
  'FastMCP': 'course-catalog-mcp',
  'Claude Agent SDK': 'lit-review-agents',
  'ReAct Agents': 'lit-review-agents',
  'RAG Pipelines': 'rag-document-qa-api',
  'Tool Routing': 'Pydantic-Recovery-Router',
  'PyTorch': 'TwoTowerMovieRec & cortex-scan',
  'Hugging Face': 'bert-sentiment-mlops',
  'Grad-CAM': 'cortex-scan',
  'ChromaDB': 'rag-document-qa-api & climate-debate-ai',
  'Docker': 'All Systems & APSCHE',
  'Composite B-Tree Indexes': 'APSCHE (< 50ms SQL)',
};

const DOMAIN_META = {
  'agentic-ai': {
    tier: 'Primary Focus',
    isPrimary: true,
    appliedIn: ['lit-review-agents', 'course-catalog-mcp', 'rag-document-qa-api'],
  },
  'backend': {
    tier: 'Primary Focus',
    isPrimary: true,
    appliedIn: ['ChatArchive', 'VIGIL-FLOOD', 'Pydantic-Recovery-Router'],
  },
  'ml-dl': {
    tier: 'ML Engineering',
    isPrimary: false,
    appliedIn: ['TwoTowerMovieRec', 'cortex-scan', 'bert-sentiment-mlops'],
  },
  'databases': {
    tier: 'Data Layer',
    isPrimary: false,
    appliedIn: ['ChatArchive', 'APSCHE', 'rag-document-qa-api'],
  },
  'devops': {
    tier: 'Infrastructure',
    isPrimary: false,
    appliedIn: ['Dockerized FastAPI', 'CI/CD Workflows'],
  },
  'foundations': {
    tier: 'CS Core',
    isPrimary: false,
    appliedIn: ['15 Production & Research Repositories'],
  },
};

const PRIORITY_ORDER = ['agentic-ai', 'backend', 'ml-dl', 'databases', 'devops', 'foundations'];

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSkill, setActiveSkill] = useState(null);

  const technicalCategories = skillCategories
    .filter((cat) => cat.id !== 'languages')
    .sort((a, b) => PRIORITY_ORDER.indexOf(a.id) - PRIORITY_ORDER.indexOf(b.id));

  const filteredCategories = technicalCategories.filter((cat) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ai') return cat.group === 'ai';
    if (activeFilter === 'backend') return cat.group === 'backend';
    if (activeFilter === 'foundations') return cat.group === 'tools' || cat.group === 'foundations';
    return true;
  });

  const primaryCategories =
    activeFilter === 'all'
      ? filteredCategories.filter((cat) => DOMAIN_META[cat.id]?.isPrimary)
      : [];

  const supportingCategories =
    activeFilter === 'all'
      ? filteredCategories.filter((cat) => !DOMAIN_META[cat.id]?.isPrimary)
      : filteredCategories;

  const renderCategoryCard = (cat, displayIndex, featured = false) => {
    const meta = DOMAIN_META[cat.id] || { tier: 'Core Stack', isPrimary: false, appliedIn: [] };
    const indexLabel = String(displayIndex + 1).padStart(2, '0');

    return (
      <SpotlightCard
        key={cat.id}
        className={`p-6 sm:p-7 flex flex-col justify-between group ${
          featured ? 'border-[var(--accent)]/30' : ''
        }`}
      >
        <div className="space-y-3">
          {/* Calm neutral card metadata */}
          <div className="flex items-center justify-between gap-2 text-xs font-sans">
            <span className="font-mono font-semibold text-[var(--subtle)]">{indexLabel}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                meta.isPrimary
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                  : 'bg-[var(--surface-2)] text-[var(--muted)]'
              }`}
            >
              {meta.tier}
            </span>
          </div>

          {/* Crisp Domain Title */}
          <h3 className="font-display font-bold text-xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
            {cat.discipline}
          </h3>

          {/* Concise Context */}
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {cat.description}
          </p>
        </div>

        {/* Technology Chips + Visible Proof Context */}
        <div className="space-y-4 pt-5 mt-5 border-t border-[var(--line)]">
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => {
              const isActive = activeSkill === skill;
              const isVerified = Boolean(SKILL_PROJECT_MAP[skill]);
              return (
                <button
                  key={skill}
                  type="button"
                  onMouseEnter={() => setActiveSkill(skill)}
                  onMouseLeave={() => setActiveSkill(null)}
                  onClick={() => setActiveSkill((prev) => (prev === skill ? null : skill))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-sans text-xs font-medium transition-all cursor-pointer text-left ${
                    isActive
                      ? 'border-[#6d4bd1] bg-[#6d4bd1] dark:border-violet-500 dark:bg-violet-600 text-white shadow-xs'
                      : 'border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[#6d4bd1] hover:bg-[#6d4bd1] hover:text-white dark:hover:border-violet-500 dark:hover:bg-violet-600 dark:hover:text-white'
                  }`}
                >
                  {isVerified && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? 'bg-white' : 'bg-[var(--good)]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{skill}</span>
                </button>
              );
            })}
          </div>

          {meta.appliedIn.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-sans text-[var(--subtle)]">
              <span className="font-medium text-[var(--muted)]">Applied in:</span>
              <span>{meta.appliedIn.join(' · ')}</span>
            </div>
          )}
        </div>
      </SpotlightCard>
    );
  };

  return (
    <section id="skills" className="py-24 sm:py-32 px-6 max-w-[1160px] mx-auto space-y-10">
      {/* Section Head */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-8">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold mb-2">
            <span className="font-mono text-[var(--accent)] mr-1.5">02</span>
            Technical Capabilities
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--text)]">
            One system. Multiple disciplines.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
          Grouped by engineering layer so you can scan primary stack depth and verified project usage at a glance.
        </p>
      </div>

      {/* Filter Tabs & Live Cross-Link Feedback */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full border text-xs font-sans font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#6d4bd1] bg-[#6d4bd1] dark:border-violet-500 dark:bg-violet-600 text-white shadow-xs'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Live Hover / Tap Project Verification Feedback */}
        <div className="min-h-[32px] flex items-center font-sans text-xs">
          {activeSkill && SKILL_PROJECT_MAP[activeSkill] ? (
            <span className="text-[var(--text)] bg-[var(--accent-soft)] px-3.5 py-1.5 rounded-full border border-[var(--accent)]/40 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--good)] shrink-0" />
              <span>
                <strong className="font-semibold">{activeSkill}</strong> &rarr; {SKILL_PROJECT_MAP[activeSkill]}
              </span>
            </span>
          ) : (
            <span className="text-[var(--muted)]">
              Green dot indicates verified usage &mdash; hover or tap a skill to inspect project context
            </span>
          )}
        </div>
      </div>

      {/* Balanced Priority-Weighted Bento Grid (Zero orphan cards) */}
      <div className="space-y-5">
        {primaryCategories.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {primaryCategories.map((cat, idx) => renderCategoryCard(cat, idx, true))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {supportingCategories.map((cat, idx) =>
            renderCategoryCard(cat, primaryCategories.length + idx, false)
          )}
        </div>
      </div>

      {/* Bottom context callout */}
      <div className="px-6 py-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-sm text-[var(--muted)]">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[var(--good)] shrink-0" />
          <span>Every skill listed corresponds directly to implemented repositories and system benchmarks.</span>
        </div>
        <a
          href="#work"
          className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline font-semibold shrink-0"
        >
          <span>Inspect systems &amp; architecture</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default SkillsSection;
