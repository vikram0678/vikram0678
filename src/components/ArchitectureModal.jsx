import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, GitFork, ShieldCheck, Activity, Terminal, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ArchitectureModal = ({ isOpen, onClose, project }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#090d1a] border border-cyan-500/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60 shrink-0">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Cpu size={18} />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-mono text-lg font-bold text-white">
                    {project?.title || 'GraphMind Agents'}
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    SYSTEM ARCHITECTURE RFC // v2.4
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Stateful Multi-Agent Orchestration & Deterministic Failure Recovery
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 overflow-y-auto space-y-8 font-sans text-slate-300 text-sm leading-relaxed">
            
            {/* Section 1: Executive Summary & Hard Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">P95 Inference Latency</span>
                <span className="text-base font-mono font-bold text-cyan-300">42ms Telemetry</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Workflow Topology</span>
                <span className="text-base font-mono font-bold text-purple-300">Cyclic StateGraph</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Checkpoint Store</span>
                <span className="text-base font-mono font-bold text-emerald-400">PostgreSQL (ACID)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Task Queue Broker</span>
                <span className="text-base font-mono font-bold text-yellow-300">Celery + Redis</span>
              </div>
            </div>

            {/* Section 2: Architectural Data Flow Diagram */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <GitFork size={14} />
                <span>Cyclic StateGraph Data Flow & Human-in-the-Loop Gate</span>
              </h4>

              <div className="p-4 rounded-xl bg-black/60 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto">
                <pre className="text-cyan-300/90 leading-tight">
{`+-----------------------------------------------------------------------------------+
|                           GRAPHMIND AGENT WORKFLOW                                |
+-----------------------------------------------------------------------------------+
                                                                                     
  [ Client Request ] ───► [ FastAPI Gateway ] ───► [ WebSocket Ingestion Session ]   
                                                             │                      
                                                             ▼                      
                                               [ LangGraph Planner Node ]           
                                                             │                      
                             ┌───────────────────────────────┴────────────────────┐ 
                             ▼                                                    ▼ 
                 [ Tool Retrieval Agent ]                             [ Web Search Worker ] 
                             │                                                    │ 
                             └───────────────────────────────┬────────────────────┘ 
                                                             ▼                      
                                                [ Dynamic Synthesizer ]             
                                                             │                      
                                                             ▼                      
                                                [ Reflection & Critique Gate ]      
                                                  ├── Score < 0.85 ──► [ Loop Back ]
                                                  └── Score >= 0.85                
                                                             │                      
                                                             ▼                      
                                                [ Human Approval Gate ]             
                                                  ├── Rejected ──► [ Planner Node ] 
                                                  └── Approved                     
                                                             │                      
                                                             ▼                      
  [ Final Artifact ] ◄─── [ PostgreSQL Checkpoint ] ◄─── [ State Finalizer ]        
`}
                </pre>
              </div>
            </div>

            {/* Section 3: Key Technical Challenges & Trade-Offs */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <ShieldCheck size={14} />
                <span>Critical Engineering Challenges & Architectural Trade-offs</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2">
                  <div className="font-semibold text-white text-sm flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
                    <span>Loop Convergence & Bounded Recursion</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cyclic multi-agent systems risk infinite recursion when critique models oscillate. I enforced hard graph recursion limits (<code className="text-cyan-300">max_iterations = 5</code>) coupled with monotonic quality convergence thresholds to prevent token burn.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2">
                  <div className="font-semibold text-white text-sm flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
                    <span>State Persistence & Crash Recovery</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    In-memory agent state vanishes if worker nodes crash mid-execution. I implemented an asynchronous PostgreSQL checkpointer that serializes graph delta states on every node transition, allowing seamless session resume.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: What Failed in v1 (Post-Mortem / Retrospective) */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <Activity size={14} />
                <span>Architecture v1 Post-Mortem (Engineering Honesty)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Failure Mode in v1:</strong> Direct HTTP polling for agent step updates overwhelmed the API gateway during 50+ concurrent multi-minute research jobs, causing connection pool exhaustion in PostgreSQL.
                <br />
                <strong>The Fix in v2:</strong> Completely decoupled ingestion from execution by streaming intermediate graph transitions over duplex WebSockets powered by Redis Pub/Sub channels, dropping database connection load by 78%.
              </p>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Terminal size={14} className="text-cyan-400" />
              <span>Full source code available on GitHub</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={project?.github || 'https://github.com/vikram0678'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-2 transition-all shadow-md shadow-cyan-500/20 cursor-pointer"
              >
                <FaGithub size={14} />
                <span>Inspect Repository</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ArchitectureModal;
