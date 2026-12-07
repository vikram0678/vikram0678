import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, BrainCircuit, GraduationCap, ShieldCheck, Code2 } from 'lucide-react';

const About = () => {
  const specs = [
    { label: 'Model Tag', val: 'Vikram-v2.4-Autonomous' },
    { label: 'Specialization', val: 'Agentic Workflows & RAG' },
    { label: 'Foundation Checkpoint', val: 'B.Tech CSE (Aditya ACET)' },
    { label: 'Inference Target', val: 'Low Latency, High Scalability' },
    { label: 'Deployment Status', val: 'Open for Opportunities' },
    { label: 'Geographic Region', val: 'India (IST / UTC+5:30)' },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-widest mb-2">
          <BrainCircuit size={16} />
          <span>System Architecture // Model Card</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
          Architecture & Weights
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Model Holographic Core Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 p-6 rounded-2xl glass-hud border-subtle relative overflow-hidden"
        >
          {/* Cyber scanner animation line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scanline pointer-events-none opacity-40" />

          <div className="flex flex-col items-center text-center">
            {/* Core Neural Icon */}
            <div className="relative my-4">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-slate-900 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,245,255,0.2)]">
                <BrainCircuit size={56} className="text-cyan-300 animate-pulse-glow" />
              </div>
              <span className="absolute -bottom-2.5 px-3 py-0.5 rounded-full bg-slate-950 border border-emerald-500/40 text-[10px] font-mono text-emerald-400">
                ● STATUS: CONVERGED
              </span>
            </div>

            <h3 className="text-xl font-bold font-mono text-white mt-3">
              Vikram Nandimandalam
            </h3>
            <p className="text-xs font-mono text-cyan-300/80 mb-5">
              AI Engineer & LLM Pipeline Architect
            </p>

            {/* Spec breakdown table */}
            <div className="w-full space-y-2 text-left font-mono text-xs">
              {specs.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between"
                >
                  <span className="text-slate-400 text-[11px]">{item.label}</span>
                  <span className="text-slate-200 text-right font-medium text-[11px]">
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Technical Objectives & Engineering Philosophy */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="p-7 rounded-2xl glass-hud border-subtle">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-3">
              <Code2 size={16} />
              <span>Core Mission & Neural Optimization</span>
            </div>
            <p className="text-slate-300 text-base leading-relaxed mb-4">
              I specialize in bridging cutting-edge generative AI research with production-grade distributed backend systems. My core engineering focus is crafting resilient multi-agent graph workflows, deterministic tool-calling mechanisms, and end-to-end retrieval pipelines.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Currently pursuing my B.Tech in Computer Science and Engineering at <strong className="text-slate-200 font-semibold">Aditya College of Engineering and Technology</strong>. I spend my deep-focus cycles engineering with LangGraph, exploring Model Context Protocol (MCP) servers, optimizing vector search indexes, and fine-tuning models for real-world enterprise deployments.
            </p>

            {/* Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <Cpu className="text-cyan-400 mb-2" size={20} />
                <div className="font-mono text-xs font-bold text-slate-200 mb-1">Stateful Agents</div>
                <div className="text-[11px] text-slate-400">Cyclic graph loops & human approval gates.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <Server className="text-purple-400 mb-2" size={20} />
                <div className="font-mono text-xs font-bold text-slate-200 mb-1">Async Pipelines</div>
                <div className="text-[11px] text-slate-400">Celery task queues & Redis pub/sub streams.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <ShieldCheck className="text-emerald-400 mb-2" size={20} />
                <div className="font-mono text-xs font-bold text-slate-200 mb-1">Model Guardrails</div>
                <div className="text-[11px] text-slate-400">Prompt isolation & safe deterministic SQL execution.</div>
              </div>
            </div>
          </div>

          {/* Academic Foundation Checkpoint */}
          <div className="p-5 rounded-xl bg-slate-900/40 border border-cyan-500/15 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 shrink-0">
              <GraduationCap size={24} className="text-cyan-400" />
            </div>
            <div>
              <div className="font-mono text-xs text-cyan-400">TRAINING CHECKPOINT // 2022 - 2026</div>
              <h4 className="font-bold text-slate-200 text-sm sm:text-base">
                Bachelor of Technology in Computer Science & Engineering
              </h4>
              <p className="text-xs text-slate-400">
                Aditya College of Engineering and Technology • Strong foundation in Data Structures, Distributed Algorithms, and Deep Learning
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
