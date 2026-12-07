import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Magnet from './ui/Magnet';
import ShinyText from './ui/ShinyText';

const DISCIPLINE_TAGS = [
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    face: 'AGENTIC AI',
    // summary: 'Graph execution & tool protocols',
    summary: '',
    skills: ['FastMCP', 'LangGraph', 'LangChain', 'Claude Agent SDK', 'ReAct Agents', 'RAG Pipelines']
  },
  {
    id: 'backend',
    name: 'Backend',
    face: 'BACKEND',
    // summary: 'High-throughput APIs & worker queues',
    summary: '',
    skills: ['Python · FastAPI', 'Celery', 'Redis Pub/Sub', 'WebSockets', 'REST APIs', 'AsyncIO']
  },
  {
    id: 'ml-dl',
    name: 'ML / DL',
    face: 'ML / DL',
    // summary: 'Fine-tuning & model evaluation',
    summary: '',
    skills: ['PyTorch', 'Hugging Face', 'Quantization · bitsandbytes', 'Grad-CAM', 'Transfer Learning']
  },
  {
    id: 'databases',
    name: 'Databases',
    face: 'DATA',
    // summary: 'Sub-50ms query & dense retrieval',
    summary: '',
    skills: ['PostgreSQL', 'Redis', 'Qdrant', 'ChromaDB', 'MySQL', 'Composite B-Tree Indexes']
  },
  {
    id: 'devops',
    name: 'DevOps',
    face: 'PLATFORM',
    // summary: 'Containers, CI/CD & Linux systems',
    summary: '',
    skills: ['Docker', 'Docker Compose', 'Linux CLI', 'Git / GitHub', 'Postman', 'CI/CD Pipelines']
  },
  {
    id: 'foundations',
    name: 'Core CS & DSA',
    face: 'CORE',
    // summary: 'Algorithmic rigor & system design',
    summary: '',
    skills: ['Python', 'Java', 'C / C++', 'Data Structures & Algorithms', 'OOP']
  },
  {
    id: 'guardrails',
    name: 'AI Guardrails & MLOps',
    face: 'CORE',
    // summary: 'Schema validation & self-healing loops',
    summary: '',
    skills: ['Pydantic v2', 'Automated Retries', 'Schema Gate', 'LLMOps', 'Evaluation Harness', 'FastAPI']
  },
];

const CYCLE_DURATION = 4500; // 4.5 seconds per discipline

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0); // Index 0: starts directly on Agentic AI!
  const [hoveredFace, setHoveredFace] = useState(null);
  const [hoveredTagId, setHoveredTagId] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoveredOverCard, setIsHoveredOverCard] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100%
  const startPos = useRef({ x: 0, y: 0 });

  const selectedDiscipline = DISCIPLINE_TAGS[activeIndex] || DISCIPLINE_TAGS[0];
  const currentFace = hoveredFace || selectedDiscipline.face;

  const manualResetRef = useRef(0);

  const handleSelectDiscipline = (index) => {
    setActiveIndex(index);
    setProgress(0);
    manualResetRef.current = Date.now();
  };

  // Auto-play reduced-motion accessibility check
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsAutoPlaying(false);
    }
  }, []);

  // 4.5s Auto-play cycle timer: sequential 1-by-1 rotation (0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 0)
  useEffect(() => {
    if (!isAutoPlaying || isHoveredOverCard || isDragging) return;

    let start = Date.now();
    let animId;

    const tick = () => {
      if (manualResetRef.current > start) {
        start = manualResetRef.current;
      }

      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / CYCLE_DURATION) * 100, 100);

      if (elapsed >= CYCLE_DURATION) {
        setActiveIndex((curr) => (curr + 1) % DISCIPLINE_TAGS.length);
        setProgress(0);
        start = Date.now();
      } else {
        setProgress(pct);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animId);
  }, [isAutoPlaying, isHoveredOverCard, isDragging]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    startPos.current = { x: e.clientX - dragOffset.y, y: e.clientY - dragOffset.x };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dy = e.clientX - startPos.current.x;
    const dx = e.clientY - startPos.current.y;
    setDragOffset({ x: Math.max(-60, Math.min(60, dx * 0.4)), y: dy * 0.5 });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section className="relative pt-12 sm:pt-20 pb-14 sm:pb-20 overflow-hidden" id="home">
      {/* Background radiant ambient glow */}
      <div
        className="pointer-events-none absolute -right-32 top-0 w-[550px] h-[550px] rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 w-[450px] h-[450px] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent-2) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-sans text-xs font-semibold shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <ShinyText text="Open to relevant opportunities" speed={4} />
            </div>

            {/* Role Eyebrow */}
            <div className="flex items-center gap-2 font-sans text-xs sm:text-[13px] uppercase tracking-[0.1em] text-[var(--subtle)] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{personalInfo.tagline}</span>
            </div>

            {/* Monumental Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.06] text-[var(--text)]">
              {personalInfo.headline}{' '}
              <span className="gradient-text">{personalInfo.headlineGradient}</span>
            </h1>

            {/* Hero Copy */}
            <p className="text-base sm:text-[17px] text-[var(--muted)] max-w-xl leading-relaxed font-sans font-normal">
              I’m <strong className="text-[var(--text)] font-semibold">{personalInfo.name}</strong> &mdash; an engineer focused on turning unpredictable LLM behaviour into dependable software through agentic workflows, strict validation, and resilient backend architecture.
            </p>

            {/* Hero Actions with Tactile Magnetic Pull */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Magnet padding={35} disabled={false}>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--text)] text-[var(--bg)] font-semibold text-sm transition-all hover:bg-[#6d4bd1] dark:hover:bg-violet-600 hover:text-white shadow-sm transform active:scale-95 cursor-pointer"
                >
                  <span>Explore selected work</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnet>

              <Magnet padding={35} disabled={false}>
                <a
                  href={personalInfo.socials.email}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-semibold text-sm hover:border-[var(--accent)] transition-all transform active:scale-95 cursor-pointer"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="w-4 h-4 opacity-75" />
                </a>
              </Magnet>

              <a
                href="#skills"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-[var(--muted)] hover:text-[var(--text)] font-sans text-sm font-medium transition-colors"
              >
                <span>View capabilities</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>

            {/* Hero Meta Info */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 text-sm font-sans font-medium text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <span className="text-[var(--accent)]">⌖</span>
                <span>Kadapa, Andhra Pradesh, India</span>
              </span>
              {/* <span className="flex items-center gap-1.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--good)]" />
                <span>Open to Opportunities · Remote / Hybrid / On-site</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[var(--accent-2)]">◎</span>
                <span>On-site &middot; Remote</span>
              </span> */}
            </div>
          </div>

          {/* Right Hero Column: Interactive 3D Engineering Core & Capability Hub */}
          <div className="lg:col-span-5 w-full">
            <div
              onMouseEnter={() => setIsHoveredOverCard(true)}
              onMouseLeave={() => setIsHoveredOverCard(false)}
              className="relative rounded-3xl border border-[var(--line)] bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[color-mix(in_srgb,var(--accent-2)_6%,var(--surface))] p-6 sm:p-7 shadow-[var(--shadow)] overflow-hidden"
            >

              {/* Header inside capability card */}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-xs text-[var(--subtle)] font-semibold tracking-wide uppercase">
                    Capability Core <span className="text-[var(--accent)] font-mono ml-1">001</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-sans font-medium text-[var(--good)]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--good)] animate-pulse" />
                  <span className="hidden sm:inline">Interactive</span>
                </div>
              </div>

              {/* 3D Rotating Cube Display Stage with Interactive Pointer Drag */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="relative h-48 sm:h-52 my-3 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
                title="Drag to rotate 3D capability core"
              >
                {/* Concentric Orbit Rings */}
                <div className="capability-orbit" aria-hidden="true" />

                {/* CSS 3D Animated Cube with dynamic drag offset */}
                <div className="capability-cube-wrap" aria-hidden="true">
                  <div
                    className="capability-cube"
                    style={{
                      transform: isDragging
                        ? `rotateX(${-25 + dragOffset.x}deg) rotateY(${35 + dragOffset.y}deg)`
                        : undefined,
                      animationPlayState: isDragging ? 'paused' : 'running'
                    }}
                  >
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(1);
                      }}
                      className={`capability-cube-face front cursor-pointer transition-all ${currentFace === 'BACKEND' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      BACKEND
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(4);
                      }}
                      className={`capability-cube-face back cursor-pointer transition-all ${currentFace === 'PLATFORM' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      PLATFORM
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(0);
                      }}
                      className={`capability-cube-face right cursor-pointer transition-all ${currentFace === 'AGENTIC AI' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      AGENTIC AI
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(2);
                      }}
                      className={`capability-cube-face left cursor-pointer transition-all ${currentFace === 'ML / DL' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      ML / DL
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(3);
                      }}
                      className={`capability-cube-face top cursor-pointer transition-all ${currentFace === 'DATA' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      DATA
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDiscipline(5);
                      }}
                      className={`capability-cube-face bottom cursor-pointer transition-all ${currentFace === 'CORE' ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}`}
                    >
                      CORE
                    </div>
                  </div>
                </div>
              </div>

              {/* Capability Summary Content */}
              <div className="space-y-3 pt-1">

                {/* Quick-scan discipline pills with interactive selection & countdown indicator */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {DISCIPLINE_TAGS.map((tag, i) => {
                    const isSelected = selectedDiscipline.id === tag.id;
                    const isHovered = hoveredTagId
                      ? hoveredTagId === tag.id
                      : hoveredFace === tag.face;
                    return (
                      <button
                        key={tag.id}
                        onClick={() => handleSelectDiscipline(i)}
                        onMouseEnter={() => {
                          setHoveredTagId(tag.id);
                          setHoveredFace(tag.face);
                        }}
                        onMouseLeave={() => {
                          setHoveredTagId(null);
                          setHoveredFace(null);
                        }}
                        className={`relative overflow-hidden px-3 py-1.5 rounded-lg border font-sans text-xs transition-all cursor-pointer ${isSelected
                          ? 'border-[#6d4bd1] bg-[#6d4bd1] dark:border-violet-500 dark:bg-violet-600 text-white font-semibold shadow-xs'
                          : isHovered
                            ? 'border-[#6d4bd1] bg-[#6d4bd1] dark:border-violet-400 dark:bg-violet-600/90 text-white font-medium shadow-2xs'
                            : 'border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] hover:border-[#6d4bd1] hover:bg-[#6d4bd1] hover:text-white dark:hover:border-violet-400 dark:hover:bg-violet-600/90 dark:hover:text-white font-medium'
                          }`}
                      >
                        <span className="relative z-10">{tag.name}</span>
                        {/* 4.5s Hairline Progress countdown indicator for active auto-playing pill */}
                        {isSelected && isAutoPlaying && !isHoveredOverCard && (
                          <span
                            className="absolute bottom-0 left-0 h-[2px] bg-white/70 transition-all ease-linear"
                            style={{ width: `${progress}%` }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Pattern 1: Concrete Technology Skills Tray (Zero layout shift, fluid crossfade) */}
                <div className="pt-1">
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/70 p-3.5 space-y-2.5 transition-all">
                    <div className="flex items-center justify-between gap-2 font-sans text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span className="font-semibold text-[var(--text)] truncate">{selectedDiscipline.name}</span>
                        <span className="text-[var(--subtle)] hidden sm:inline">&middot;</span>
                        <span className="text-[var(--muted)] font-normal truncate hidden sm:inline">{selectedDiscipline.summary}</span>
                      </div>
                      <span className="text-[var(--subtle)] font-medium shrink-0">
                        {selectedDiscipline.skills.length} tools
                      </span>
                    </div>

                    {/* Concrete Technology Chips */}
                    <div className="flex flex-wrap gap-1.5 min-h-[58px] items-center">
                      {selectedDiscipline.skills.map((skill, sIdx) => (
                        <span
                          key={`${selectedDiscipline.id}-${sIdx}`}
                          className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] font-sans text-xs font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all animate-in fade-in duration-150 shadow-2xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Action Link to Full Capabilities Section */}
                <div className="pt-2.5 border-t border-[var(--line)] flex items-center justify-between font-sans text-xs">
                  <span className="text-[var(--muted)] font-medium">6 core engineering domains</span>
                  <a
                    href="#skills"
                    className="text-[var(--accent)] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inspect full matrix</span>
                    <span aria-hidden="true">&darr;</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
