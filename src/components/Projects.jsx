/* eslint-disable no-unused-vars */
import React, { useState, useMemo } from 'react';
import { ArrowRight, Search, ExternalLink, Network, TableProperties, Sparkles, Activity, ShieldCheck, Database, Radio, Cpu, Layers, Workflow, CheckCircle2, Play } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ArchitectureCanvas from './ArchitectureCanvas';

const FILTER_BUTTONS = [
  { id: 'all', label: 'All Systems', count: 15 },
  { id: 'agentic', label: 'Multi-Agent & LLMs', count: 5 },
  { id: 'dl', label: 'Deep Learning & RecSys', count: 5 },
  { id: 'backend', label: 'Backend & MLOps', count: 4 },
  { id: 'cv', label: 'Computer Vision', count: 2 },
];

// 3 Core Production Flagship Platforms - Apple-Grade Compact Square System Cards
const FEATURED_PRODUCTION_SYSTEMS = [
  {
    id: 'chatarchive',
    index: '01',
    title: 'ChatArchive',
    eyebrow: 'Async Vector ETL',
    tagline: 'Asynchronous ETL pipeline streaming chat conversations into Qdrant vector memory without API lag.',
    repo: 'https://github.com/vikram0678/chatarchive',
    liveUrl: '',
    caseStudyId: 2, // Opens ChatArchive in Right-Side Drawer
    metrics: {
      value: '< 45ms',
      unit: 'P99 Latency',
      label: 'P99 Vector Search Latency',
      badge: 'Zero API Lag'
    },
    tags: ['FastAPI', 'Celery', 'Redis', 'Qdrant', 'spaCy']
  },
  {
    id: 'vigil-flood',
    index: '02',
    title: 'VIGIL-FLOOD',
    eyebrow: 'Distributed IoT',
    tagline: 'Real-time flood monitoring platform streaming IoT river telemetry with automated satellite failover.',
    repo: 'https://github.com/vikram0678/vigil-flood',
    liveUrl: 'https://vigil-flood.vercel.app',
    caseStudyId: 15, // Opens VIGIL-FLOOD in Right-Side Drawer
    metrics: {
      value: '0ms',
      unit: 'Stream Delay',
      label: 'Live WebSocket Stream Telemetry',
      badge: 'Satellite Failover'
    },
    tags: ['Python', 'WebSockets', 'FastAPI', 'IoT Telemetry']
  },
  {
    id: 'pydantic-recovery-router',
    index: '03',
    title: 'Pydantic-Recovery-Router',
    eyebrow: 'AI Gateways & Guardrails',
    tagline: 'Autonomous API validation gateway intercepting unstructured AI outputs with self-healing retry loops.',
    repo: 'https://github.com/vikram0678/pydantic-recovery-router',
    liveUrl: '',
    caseStudyId: 16, // Opens Pydantic-Recovery-Router in Right-Side Drawer
    metrics: {
      value: '98%',
      unit: 'Recovery Rate',
      label: 'Failure & Hallucination Reduction',
      badge: 'Self-Healing Retries'
    },
    tags: ['Pydantic v2', 'FastAPI', 'Dynamic Retries', 'LLMOps']
  }
];

const Projects = ({ onOpenCaseStudy, onToggleCompare, selectedForCompare }) => {
  const [viewMode, setViewMode] = useState('canvas'); // 'canvas' (Concept 3) or 'table'
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered Vault list for table view
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      let categoryMatch = false;
      if (activeFilter === 'all') {
        categoryMatch = true;
      } else if (activeFilter === 'agentic') {
        categoryMatch = project.categoryFilter.includes('agentic') || project.category.includes('Agent');
      } else if (activeFilter === 'dl') {
        categoryMatch = project.categoryFilter.includes('dl') || project.categoryFilter.includes('recsys') || project.category.includes('Deep Learning');
      } else if (activeFilter === 'backend') {
        categoryMatch = project.categoryFilter.includes('backend') || project.categoryFilter.includes('mlops') || project.category.includes('Backend');
      } else if (activeFilter === 'cv') {
        categoryMatch = project.categoryFilter.includes('cv') || project.category.includes('Vision');
      }

      const q = searchQuery.toLowerCase().trim();
      const searchMatch = !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.highlight && project.highlight.toLowerCase().includes(q)) ||
        project.tags.some(t => t.toLowerCase().includes(q));

      return categoryMatch && searchMatch;
    });
  }, [activeFilter, searchQuery]);

  // return (
  //   <section id="work" className="py-20 sm:py-28 px-6 max-w-[1160px] mx-auto space-y-10">

  //     {/* 1. Section Header & Executive View Mode Switcher */}
  //     <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-7">
  //       <div className="space-y-2">
  //         <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
  //           01 / System Architecture Topology
  //         </p>
  //         <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] tracking-tight">
  //           15 Connected Systems. Zero Scroll Fatigue.
  //         </h2>
  //         <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
  //           Explore how 15 autonomous multi-agent pipelines, neural retrieval models, and distributed backends interconnect through shared state, vector, and inference infrastructure.
  //         </p>
  //       </div>

  //       {/* View Mode Toggle: Canvas Map vs Linear Index */}
  //       <div className="flex items-center gap-1.5 p-1 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] shrink-0 self-start md:self-auto font-mono text-xs">
  //         <button
  //           onClick={() => setViewMode('canvas')}
  //           className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer font-semibold ${
  //             viewMode === 'canvas'
  //               ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm border border-[var(--line)]'
  //               : 'text-[var(--muted)] hover:text-[var(--text)]'
  //           }`}
  //         >
  //           <Network className="w-3.5 h-3.5 text-[var(--accent)]" />
  //           <span>Topology Graph</span>
  //         </button>

  //         <button
  //           onClick={() => setViewMode('table')}
  //           className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer font-semibold ${
  //             viewMode === 'table'
  //               ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm border border-[var(--line)]'
  //               : 'text-[var(--muted)] hover:text-[var(--text)]'
  //           }`}
  //         >
  //           <TableProperties className="w-3.5 h-3.5 text-[var(--accent-2)]" />
  //           <span>Compact Index</span>
  //         </button>
  //       </div>
  //     </div>

  //     {/* 2. Main Display Stage: Topology Canvas (Concept 3) OR Compact Table */}
  //     {viewMode === 'canvas' ? (
  //       <ArchitectureCanvas
  //         onOpenCaseStudy={onOpenCaseStudy}
  //         onToggleCompare={onToggleCompare}
  //         selectedForCompare={selectedForCompare}
  //       />
  //     ) : (
  //       /* Alternate Compact Table View (Inside Same Fixed Boundary) */
  //       <div className="space-y-4">
  //         <div className="flex flex-wrap items-center justify-between gap-4">
  //           {/* Category Filter Pills */}
  //           <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
  //             {FILTER_BUTTONS.map((btn) => (
  //               <button
  //                 key={btn.id}
  //                 onClick={() => setActiveFilter(btn.id)}
  //                 className={`px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
  //                   activeFilter === btn.id
  //                     ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold shadow-xs'
  //                     : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line)]'
  //                 }`}
  //               >
  //                 <span>{btn.label}</span>
  //                 <span className="ml-1.5 opacity-60 text-[10px]">({btn.count})</span>
  //               </button>
  //             ))}
  //           </div>

  //           {/* Quick-Search Filter */}
  //           <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] w-full sm:w-72">
  //             <Search className="w-3.5 h-3.5 shrink-0" />
  //             <input
  //               type="search"
  //               value={searchQuery}
  //               onChange={(e) => setSearchQuery(e.target.value)}
  //               placeholder="Search by algorithm, stack, keyword..."
  //               className="w-full bg-transparent border-none outline-none text-xs text-[var(--text)] placeholder-[var(--subtle)] font-sans"
  //             />
  //           </div>
  //         </div>

  //         <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden shadow-sm">
  //           <div className="overflow-x-auto max-h-[520px]">
  //             <table className="w-full text-left border-collapse min-w-[850px]">
  //               <thead className="sticky top-0 z-10">
  //                 <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono text-[11px] uppercase tracking-wider text-[var(--subtle)]">
  //                   <th className="py-3 px-4 font-semibold"># & System</th>
  //                   <th className="py-3 px-4 font-semibold">Category</th>
  //                   <th className="py-3 px-4 font-semibold">Algorithmic Highlight & Metric</th>
  //                   <th className="py-3 px-4 font-semibold">Tech Stack</th>
  //                   <th className="py-3 px-4 font-semibold text-right">Actions</th>
  //                 </tr>
  //               </thead>
  //               <tbody className="divide-y divide-[var(--line)] font-sans text-xs">
  //                 {filteredProjects.map((project) => {
  //                   const isSelected = selectedForCompare.some((p) => p.id === project.id);
  //                   return (
  //                     <tr
  //                       key={project.id}
  //                       onClick={() => onOpenCaseStudy(project.id)}
  //                       className="group hover:bg-[var(--surface-2)]/80 transition-colors cursor-pointer"
  //                     >
  //                       {/* Index & Name */}
  //                       <td className="py-3 px-4 font-mono">
  //                         <div className="flex items-center gap-2">
  //                           <span className="text-[var(--subtle)] text-[11px] w-6 shrink-0">
  //                             {project.index}
  //                           </span>
  //                           <div>
  //                             <div className="font-semibold text-sm text-[var(--text)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1.5">
  //                               <span>{project.title}</span>
  //                               {project.isFlagship && (
  //                                 <Sparkles className="w-3 h-3 text-amber-400" />
  //                               )}
  //                             </div>
  //                             <span className="text-[10px] text-[var(--subtle)] block sm:hidden">
  //                               {project.category}
  //                             </span>
  //                           </div>
  //                         </div>
  //                       </td>

  //                       {/* Category */}
  //                       <td className="py-3 px-4">
  //                         <span className="px-2 py-0.5 rounded-full border border-[var(--line)] bg-[var(--surface-2)] font-mono text-[10px] text-[var(--muted)] whitespace-nowrap">
  //                           {project.category}
  //                         </span>
  //                       </td>

  //                       {/* Algorithmic Highlight */}
  //                       <td className="py-3 px-4">
  //                         <div className="max-w-md">
  //                           <div className="text-xs text-[var(--text)] leading-snug font-medium">
  //                             {project.highlight || project.description}
  //                           </div>
  //                           {project.metrics?.primary && (
  //                             <div className="flex items-center gap-1.5 mt-0.5 font-mono text-[11px]">
  //                               <span className="text-emerald-400 font-bold">{project.metrics.primary}</span>
  //                               <span className="text-[var(--subtle)]">&middot;</span>
  //                               <span className="text-[var(--muted)] text-[10px]">{project.metrics.label}</span>
  //                             </div>
  //                           )}
  //                         </div>
  //                       </td>

  //                       {/* Stack Tags */}
  //                       <td className="py-3 px-4">
  //                         <div className="flex flex-wrap gap-1 max-w-xs">
  //                           {project.tags.slice(0, 4).map((tag, tIdx) => (
  //                             <span
  //                               key={tIdx}
  //                               className="px-1.5 py-0.5 rounded border border-[var(--line)] bg-[var(--surface)] text-[10px] font-mono text-[var(--muted)] whitespace-nowrap"
  //                             >
  //                               {tag}
  //                             </span>
  //                           ))}
  //                         </div>
  //                       </td>

  //                       {/* Actions */}
  //                       <td className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
  //                         <div className="flex items-center justify-end gap-2">
  //                           <button
  //                             onClick={() => onToggleCompare(project)}
  //                             className={`px-2 py-1 rounded-md border text-[10px] font-mono transition-colors cursor-pointer ${
  //                               isSelected
  //                                 ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold'
  //                                 : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]'
  //                             }`}
  //                           >
  //                             {isSelected ? '✓ Compare' : '+ Compare'}
  //                           </button>

  //                           <a
  //                             href={project.repo}
  //                             target="_blank"
  //                             rel="noreferrer"
  //                             className="p-1 rounded-md border border-[var(--line)] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
  //                             title="View source repository"
  //                           >
  //                             <ExternalLink className="w-3.5 h-3.5" />
  //                           </a>

  //                           <button
  //                             onClick={() => onOpenCaseStudy(project.id)}
  //                             className="px-2.5 py-1 rounded-md bg-[var(--surface-2)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-white font-mono text-[10px] font-semibold transition-all cursor-pointer flex items-center gap-1"
  //                           >
  //                             <span>Deep Dive</span>
  //                             <ArrowRight className="w-3 h-3" />
  //                           </button>
  //                         </div>
  //                       </td>
  //                     </tr>
  //                   );
  //                 })}
  //               </tbody>
  //             </table>
  //           </div>
  //         </div>
  //       </div>
  //     )}

  //     {/* 3. Engineering Lens Callout */}
  //     <article className="p-7 sm:p-8 rounded-2xl border border-[var(--line)] bg-gradient-to-br from-[var(--surface)] to-[var(--surface-2)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
  //       <div className="lg:col-span-6 space-y-3">
  //         <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
  //           Engineering lens / 01
  //         </p>
  //         <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text)] tracking-tight">
  //           What makes a system dependable?
  //         </h3>
  //         <p className="text-sm text-[var(--muted)] leading-relaxed">
  //           My work is centred on the boundary between probabilistic AI and deterministic software. The goal is to make every hand-off observable, validated, and recoverable.
  //         </p>
  //         <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
  //           <span className="px-2.5 py-1 rounded-md border border-[var(--line)] text-[var(--muted)]">Validate early</span>
  //           <span className="px-2.5 py-1 rounded-md border border-[var(--line)] text-[var(--muted)]">Recover safely</span>
  //           <span className="px-2.5 py-1 rounded-md border border-[var(--line)] text-[var(--muted)]">Observe the flow</span>
  //         </div>
  //       </div>

  //       <div className="lg:col-span-6 grid grid-cols-2 gap-3 font-mono text-xs">
  //         <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_75%,transparent)]">
  //           <b className="block text-[10px] text-[var(--accent)] mb-1">01 / INPUT</b>
  //           <span className="text-[11px] text-[var(--muted)] leading-snug">Unstructured request or event</span>
  //         </div>
  //         <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_75%,transparent)]">
  //           <b className="block text-[10px] text-[var(--accent)] mb-1">02 / ORCHESTRATE</b>
  //           <span className="text-[11px] text-[var(--muted)] leading-snug">Agent or async workflow</span>
  //         </div>
  //         <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_75%,transparent)]">
  //           <b className="block text-[10px] text-[var(--accent)] mb-1">03 / VALIDATE</b>
  //           <span className="text-[11px] text-[var(--muted)] leading-snug">Schema and business rules</span>
  //         </div>
  //         <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_75%,transparent)]">
  //           <b className="block text-[10px] text-[var(--accent)] mb-1">04 / RECOVER</b>
  //           <span className="text-[11px] text-[var(--muted)] leading-snug">Retry, fallback, or safe failure</span>
  //         </div>
  //       </div>
  //     </article>

  //     {/* 4. GitHub Outlink */}
  //     <div className="flex justify-center pt-2">
  //       <a
  //         href="https://github.com/vikram0678"
  //         target="_blank"
  //         rel="noreferrer"
  //         className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-semibold text-xs hover:border-[var(--accent)] transition-all transform hover:-translate-y-0.5 shadow-sm"
  //       >
  // <span>Explore all 15 repositories on GitHub</span>
  //         <ArrowRight className="w-4 h-4" />
  //       </a>
  //     </div>
  //   </section>
  // );

  // =========================================================================
  // ACTIVE PRODUCTION VIEW: 3 Apple-Grade Symmetrical Square Cards (~380px)
  // Progressive Disclosure: Click any card to slide open the Right-Side Drawer
  // =========================================================================
  return (
    <section id="work" className="py-16 sm:py-24 px-6 max-w-[1240px] mx-auto space-y-10">

      {/* 1. Apple Minimalist Section Eyebrow & Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-7">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-sans text-xs uppercase tracking-[0.12em] text-[var(--subtle)] font-semibold">
              <span className="text-[var(--accent)] font-mono mr-1.5">01</span>
              Core Engineering Platforms
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--good)]/30 bg-[var(--good)]/10 font-sans text-xs text-[var(--good)] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--good)] animate-pulse" />
              Click any card for architecture drawer
            </span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--text)] leading-[1.12]">
            Production-Grade Architectures. Engineered for Reliability.
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Three high-reliability platforms spanning asynchronous vector ETL, real-time IoT failover streaming, and self-healing AI schema validation gateways.
          </p>
        </div>

        {/* Minimalist GitHub Link */}
        <a
          href="https://github.com/vikram0678"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] font-sans text-xs font-semibold transition-all shrink-0 self-start md:self-auto group shadow-2xs"
        >
          <span>GitHub: @vikram0678</span>
          <ExternalLink className="w-3.5 h-3.5 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" />
        </a>
      </div>

      {/* 2. Apple Squircle Grid: 3 Symmetrical Square Cards (1:1 Ratio, ~380px Height) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {FEATURED_PRODUCTION_SYSTEMS.map((system) => (
          <div
            key={system.id}
            onClick={() => onOpenCaseStudy(system.caseStudyId)}
            className="group relative flex flex-col justify-between p-6 rounded-[28px] border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer min-h-[380px]"
          >
            {/* Top Region: Header Row, Title, Value Hook */}
            <div className="space-y-3.5">

              {/* Card Eyebrow & Outbound Links (Live App + Repo) */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]/60">
                <span className="font-sans text-xs font-semibold text-[var(--subtle)] tracking-wide truncate shrink">
                  <span className="font-mono text-[var(--accent)] mr-1.5">{system.index}</span>
                  {system.eyebrow}
                </span>

                {/* Top Right: External Destination Links (Guaranteed Zero-Wrap) */}
                <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  {system.liveUrl && (
                    <a
                      href={system.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[var(--good)]/40 bg-[var(--good)]/10 text-[var(--good)] hover:bg-[var(--good)]/20 transition-all font-sans font-semibold text-xs shrink-0"
                      title="Open Live Production Web App"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--good)] animate-pulse" />
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={system.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] transition-all font-sans font-semibold text-xs shrink-0"
                    title="View GitHub Repository"
                  >
                    <span>Repo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Title & High-Contrast, Substantive Tagline */}
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-2xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {system.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-2 font-normal">
                  {system.tagline}
                </p>
              </div>

              {/* Apple Hero Stat: Deep Contrast Typographic Highlight */}
              <div className="py-3 px-3.5 rounded-2xl bg-[var(--surface-2)]/80 border border-[var(--line)]/70 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-black text-3xl sm:text-4xl text-[var(--good)] tracking-tight">
                      {system.metrics.value}
                    </span>
                    {system.metrics.unit && (
                      <span className="font-mono text-[10px] text-[var(--accent)] font-bold uppercase tracking-wider">
                        {system.metrics.unit}
                      </span>
                    )}
                  </div>
                  <span className="px-2 py-0.5 rounded-full border border-[var(--good)]/40 bg-[var(--good)]/10 font-mono text-[9px] text-[var(--good)] font-bold tracking-tight shrink-0">
                    {system.metrics.badge}
                  </span>
                </div>
                <div className="text-[11px] font-sans font-semibold text-[var(--text)]/80 leading-snug">
                  {system.metrics.label}
                </div>
              </div>
            </div>

            {/* Bottom Region: Core Stack Tags + Click Drawer Cue */}
            <div className="pt-4 mt-2 border-t border-[var(--line)]/60 space-y-3.5">

              {/* Single Clean Row of Core Tech Tags */}
              <div className="flex flex-wrap gap-1.5">
                {system.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] font-sans text-xs text-[var(--text)] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Slide-Over Drawer Action Trigger (Crisp Sans-Serif CTA) */}
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors pt-0.5">
                <span className="flex items-center gap-1.5 font-sans">
                  <Workflow className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Architecture &amp; Key Highlights</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform text-[var(--accent)]" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Apple-Grade Bottom Assurance Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--muted)]">
        <div className="flex items-center gap-2.5 font-sans">
          <span className="w-2 h-2 rounded-full bg-[var(--good)] shrink-0" />
          <span className="text-[var(--text)] font-semibold">Built for reliability</span>
          <span className="hidden md:inline text-[var(--muted)]">&middot; Click any project above to inspect architecture diagrams &amp; trade-offs</span>
        </div>

        <a
          href="https://github.com/vikram0678?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-sm text-[var(--accent)] hover:underline font-semibold shrink-0"
        >
          <span>Browse all repositories</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default Projects;
