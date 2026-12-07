import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Layers, Terminal, Sparkles, Send, 
  BrainCircuit, GraduationCap, CheckCircle2, Play, Pause, 
  SkipForward, RotateCcw, Cpu, Copy, Check
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const StudioWorkbench = ({
  activeTab,
  setActiveTab,
  epoch,
  loss,
  learningRate,
  setLearningRate,
  activation,
  setActivation,
  isTraining,
  setIsTraining,
  onStep,
  onReset,
}) => {
  const [promptInput, setPromptInput] = useState('Research multi-agent market architectures and synthesize findings');
  const [inferenceResult, setInferenceResult] = useState(null);
  const [isInferring, setIsInferring] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

  const tabs = [
    { id: 'architecture', label: 'Architecture', icon: BrainCircuit },
    { id: 'skills', label: 'Weights & Skills', icon: Layers },
    { id: 'projects', label: 'Checkpoints', icon: Terminal },
    { id: 'training', label: 'Training Lab', icon: Activity },
    { id: 'gateway', label: 'API Gateway', icon: Send },
  ];

  const runPromptInference = () => {
    if (!promptInput.trim() || isInferring) return;
    setIsInferring(true);
    setInferenceResult(null);

    setTimeout(() => {
      setInferenceResult({
        agent: 'GraphMind-v2.4-Agent',
        latency: '34ms',
        tokens: 388,
        output: `[200 OK] Executed 12-node LangGraph cyclic workflow. Synthesized vector sources via ChromaDB. Human approval verified. Precision confidence: 99.4%.`
      });
      setIsInferring(false);
    }, 750);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    setContactStatus('sending');

    setTimeout(() => {
      setContactStatus('sent');
      window.location.href = `mailto:nandimandalamvikram6@gmail.com?subject=Inference Inquiry from ${encodeURIComponent(contactData.name)}&body=${encodeURIComponent(contactData.message + '\n\nFrom: ' + contactData.email)}`;
      setTimeout(() => setContactStatus('idle'), 4000);
    }, 600);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('nandimandalamvikram6@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#060913]/95 border-l border-cyan-500/15 backdrop-blur-2xl overflow-hidden">
      {/* Top Segmented Navigation Bar */}
      <div className="p-3 sm:p-4 border-b border-cyan-500/15 bg-black/40 shrink-0">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-800/90 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-fit px-3 py-2 rounded-lg text-xs font-mono font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,245,255,0.15)] font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-cyan-400' : 'text-slate-500'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Spacious Content Body */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 font-sans">
        <AnimatePresence mode="wait">
          {/* TAB 1: SYSTEM ARCHITECTURE & MODEL CARD */}
          {activeTab === 'architecture' && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Profile Header Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-black border border-cyan-500/20 relative overflow-hidden">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 mb-2">
                      ● MODEL SPEC // VIKRAM-v2.4
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
                      Vikram Nandimandalam
                    </h2>
                    <p className="text-sm text-cyan-300 font-mono mt-1">
                      Autonomous AI Systems & Backend Pipeline Architect
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end text-right font-mono text-[10px] text-slate-400">
                    <span className="text-emerald-400 font-bold">STATE: CONVERGED</span>
                    <span>LATENCY: &lt; 35ms</span>
                    <span>REGION: INDIA (IST)</span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mt-4">
                  AI Engineer specializing in transforming complex agentic architectures into reliable, production-ready systems. Focused on multi-agent graph orchestration with <strong className="text-cyan-300 font-medium">LangGraph</strong>, deterministic tool execution with <strong className="text-cyan-300 font-medium">Model Context Protocol (MCP)</strong>, and scalable vector indexing with <strong className="text-cyan-300 font-medium">FastAPI & ChromaDB</strong>.
                </p>
              </div>

              {/* Academic Training Foundation */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 shrink-0 mt-0.5">
                  <GraduationCap size={20} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                    Foundational Checkpoint // 2022 - 2026
                  </div>
                  <div className="font-bold text-white text-sm mt-0.5 font-mono">
                    B.Tech in Computer Science and Engineering
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Aditya College of Engineering and Technology • Deep focus in Distributed Computing, Data Structures, and Generative AI.
                  </div>
                </div>
              </div>

              {/* Architectural Pillars */}
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                  Core Architectural Pillars
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <Cpu className="text-cyan-400 mb-2" size={18} />
                    <div className="font-mono text-xs font-bold text-white mb-1">Stateful Agents</div>
                    <div className="text-xs text-slate-400 leading-relaxed">
                      Cyclic state graphs, persistent memory checkpoints, and human approval gates.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <Terminal className="text-purple-400 mb-2" size={18} />
                    <div className="font-mono text-xs font-bold text-white mb-1">Protocol Agents</div>
                    <div className="text-xs text-slate-400 leading-relaxed">
                      Model Context Protocol (MCP) servers with AST validation and schema safety.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <Layers className="text-emerald-400 mb-2" size={18} />
                    <div className="font-mono text-xs font-bold text-white mb-1">Vector Storage</div>
                    <div className="text-xs text-slate-400 leading-relaxed">
                      High-throughput semantic chunking and cosine similarity index with ChromaDB.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: NEURAL WEIGHTS & SKILLS */}
          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="border-b border-slate-800 pb-3">
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">Trained Weights</span>
                <h3 className="text-xl font-bold font-mono text-white mt-1">
                  Layer Capabilities Matrix
                </h3>
              </div>

              {/* Layer 1: Generative AI & Agents */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-cyan-500/25 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-cyan-400 uppercase">
                    Layer 01 // Generative AI & Agents
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-black/60">
                    Confidence: 99.4%
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["LangGraph", "Multi-Agent Workflows", "RAG Pipelines", "Model Context Protocol (MCP)", "Prompt Engineering", "PyTorch", "Hugging Face"].map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Layer 2: High-Throughput Distributed Backend */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-purple-500/25 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-purple-400 uppercase">
                    Layer 02 // Distributed Backend & Serving
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-black/60">
                    Async I/O • Latency &lt; 35ms
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["FastAPI", "Flask", "Celery", "Redis Pub/Sub", "Docker", "WebSockets", "Node.js", "RESTful APIs"].map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-purple-950/40 border border-purple-500/30 text-xs font-mono text-purple-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Layer 3: Vector & Persistent Memory */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-teal-500/25 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-teal-400 uppercase">
                    Layer 03 // Vector Stores & Memory
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-black/60">
                    Cosine Similarity
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["ChromaDB", "PostgreSQL", "pgvector", "MySQL", "MongoDB", "Firebase", "Semantic Chunking"].map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-teal-950/40 border border-teal-500/30 text-xs font-mono text-teal-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Layer 4: Algorithmic Foundations */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-emerald-500/25 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-emerald-400 uppercase">
                    Layer 04 // Languages & CS Foundations
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 px-2 py-0.5 rounded bg-black/60">
                    Core Weights
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Python", "JavaScript", "C++", "Java", "Data Structures", "Algorithms", "CI/CD & Git"].map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono text-emerald-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: DEPLOYED CHECKPOINTS (PROJECTS) */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="border-b border-slate-800 pb-3">
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">Inference Endpoints</span>
                <h3 className="text-xl font-bold font-mono text-white mt-1">
                  Deployed Model Checkpoints
                </h3>
              </div>

              {/* Project 1: GraphMind Agents */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-cyan-500/25 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase">Checkpoint v2.4</span>
                    <h4 className="text-base font-bold font-mono text-white">GraphMind Agents</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[10px]">
                    ONLINE 200 OK • 42ms
                  </span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Autonomous multi-agent research and drafting engine orchestrated with LangGraph. Incorporates human-in-the-loop approval gates, real-time WebSocket telemetry, and containerized Celery worker pools.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["LangGraph", "FastAPI", "Celery", "PostgreSQL", "Redis", "Docker"].map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs font-mono">
                  <span className="text-slate-400">Architecture: Cyclic StateGraph</span>
                  <a
                    href="https://github.com/vikram0678"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-all cursor-pointer"
                  >
                    <FaGithub size={13} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Project 2: Text2SQL MCP */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-mono text-purple-400 font-semibold uppercase">Checkpoint v1.8</span>
                    <h4 className="text-base font-bold font-mono text-white">Text2SQL MCP</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[10px]">
                    ACTIVE 200 OK • 31ms
                  </span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Natural language database querying agent built on Model Context Protocol (MCP). Enables plain English queries against live sales databases with AST query safety filters and schema isolation.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["FastAPI", "Model Context Protocol", "Docker", "SQL", "Python"].map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs font-mono">
                  <span className="text-slate-400">Protocol: MCP v1.0 Spec</span>
                  <a
                    href="https://github.com/vikram0678"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                  >
                    <FaGithub size={13} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Project 3: Vector Ingest Service */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-mono text-teal-400 font-semibold uppercase">Checkpoint v1.2</span>
                    <h4 className="text-base font-bold font-mono text-white">Vector Ingest Service</h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[10px]">
                    1.2k docs/min
                  </span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Asynchronous semantic document ingestion and retrieval service. Implements recursive chunking, text embedding pipelines, and ChromaDB persistent vector collections.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["FastAPI", "Celery", "ChromaDB", "Python", "Vector Embeddings"].map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs font-mono">
                  <span className="text-slate-400">Indexing: Cosine Distance</span>
                  <a
                    href="https://github.com/vikram0678"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                  >
                    <FaGithub size={13} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Interactive Test Inference Sandbox */}
              <div className="p-4 rounded-2xl bg-black/80 border border-cyan-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Sparkles size={14} /> Live Inference Runner
                  </span>
                  <span>POST /v1/agent/invoke</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 outline-none focus:border-cyan-400"
                    placeholder="Enter test inference prompt..."
                  />
                  <button
                    onClick={runPromptInference}
                    disabled={isInferring}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-mono font-bold text-xs hover:bg-cyan-400 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    {isInferring ? 'Running...' : 'Execute'}
                  </button>
                </div>
                {inferenceResult && (
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-emerald-500/30 font-mono text-xs text-emerald-300 space-y-1">
                    <div className="text-slate-400 text-[11px]">
                      Agent: {inferenceResult.agent} • {inferenceResult.latency} • {inferenceResult.tokens} tokens
                    </div>
                    <div>{inferenceResult.output}</div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 4: TRAINING LAB (TENSORFLOW PLAYGROUND) */}
          {activeTab === 'training' && (
            <motion.div
              key="training"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="border-b border-slate-800 pb-3">
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">Playground Controls</span>
                <h3 className="text-xl font-bold font-mono text-white mt-1">
                  Model Training Simulator
                </h3>
              </div>

              {/* Loop Controller Bar */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/20 flex flex-wrap items-center justify-between gap-3 font-mono">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsTraining(!isTraining)}
                    className={`px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      isTraining
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                        : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.4)]'
                    }`}
                  >
                    {isTraining ? <Pause size={15} /> : <Play size={15} className="fill-current" />}
                    <span>{isTraining ? 'Pause Loop' : 'Start Loop'}</span>
                  </button>

                  <button
                    onClick={onStep}
                    disabled={isTraining}
                    className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-300 transition-colors disabled:opacity-40 cursor-pointer"
                    title="Step 1 Iteration"
                  >
                    <SkipForward size={16} />
                  </button>

                  <button
                    onClick={onReset}
                    className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                    title="Reset to Initial State"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase">Epoch:</span>{' '}
                    <span className="text-cyan-300 font-bold">{String(epoch).padStart(5, '0')}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase">Loss:</span>{' '}
                    <span className="text-emerald-400 font-bold">{loss.toFixed(4)}</span>
                  </div>
                </div>
              </div>

              {/* Hyperparameter Settings */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase mb-2">Learning Rate</div>
                  <div className="flex gap-1">
                    {[0.0001, 0.001, 0.01, 0.1].map((lr) => (
                      <button
                        key={lr}
                        onClick={() => setLearningRate(lr)}
                        className={`flex-1 py-1 rounded text-[11px] cursor-pointer ${
                          learningRate === lr
                            ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lr}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-[10px] text-slate-500 uppercase mb-2">Activation Function</div>
                  <div className="flex gap-1">
                    {['GELU', 'SwiGLU', 'ReLU', 'Softmax'].map((act) => (
                      <button
                        key={act}
                        onClick={() => setActivation(act)}
                        className={`flex-1 py-1 rounded text-[11px] cursor-pointer ${
                          activation === act
                            ? 'bg-purple-500/20 text-purple-300 font-bold border border-purple-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {act}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Loss Trajectory Sparkline */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-2">
                  <span className="text-cyan-300 flex items-center gap-1.5 font-bold">
                    <Activity size={14} /> Cross-Entropy Loss Trajectory
                  </span>
                  <span>Minima: 0.0042</span>
                </div>
                <div className="h-24 w-full relative">
                  <svg viewBox="0 0 320 80" className="w-full h-full overflow-visible">
                    <line x1="0" y1="20" x2="320" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="0" y1="50" x2="320" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="0" y1="70" x2="320" y2="70" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <path
                      d="M 10 70 Q 60 55, 110 40 T 210 24 T 310 14"
                      fill="none"
                      stroke="#00f5ff"
                      strokeWidth="2.5"
                    />
                    <circle cx="310" cy="14" r="4" className="fill-cyan-400 animate-ping opacity-75" />
                    <circle cx="310" cy="14" r="3.5" className="fill-cyan-300" />
                  </svg>
                </div>
              </div>

              {/* Terminal Logs */}
              <div className="p-3.5 rounded-xl bg-black/80 border border-slate-800 font-mono text-[11px] space-y-1">
                <div className="text-slate-500 mb-1 flex items-center gap-1.5">
                  <Terminal size={12} /> AdamW Backprop Feed
                </div>
                <div className="text-slate-400">❯ Step #{epoch * 16}: eval_loss={loss.toFixed(4)}, lr={learningRate}, grad_norm=0.18</div>
                <div className="text-cyan-300">❯ Attention heads: calibrated 8 multi-head queries</div>
                <div className="text-emerald-400">❯ Weights status: Optimal convergence state</div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: API GATEWAY (CONTACT) */}
          {activeTab === 'gateway' && (
            <motion.div
              key="gateway"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="border-b border-slate-800 pb-3">
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">Gateway Handshake</span>
                <h3 className="text-xl font-bold font-mono text-white mt-1">
                  Establish Direct Connection
                </h3>
              </div>

              {/* Direct Quick Connection Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                <button
                  onClick={copyEmailToClipboard}
                  className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/25 hover:border-cyan-400 text-cyan-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                </button>

                <a
                  href="https://github.com/vikram0678"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <FaGithub size={15} />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/nandimandalam-vikram/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#0077b5] text-slate-300 hover:text-[#0077b5] transition-all flex items-center justify-center gap-2"
                >
                  <FaLinkedin size={15} className="text-[#0077b5]" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>

              {/* API Request Form */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 font-mono">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 text-xs text-slate-400">
                  <span className="text-cyan-300 font-bold">POST /v1/messages/send</span>
                  <span className="text-[10px] text-slate-500">JSON PAYLOAD</span>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[10px]">
                      "client_name": string
                    </label>
                    <input
                      type="text"
                      required
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      className="w-full bg-black/60 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400 transition-all font-mono"
                      placeholder='"Sam Altman"'
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[10px]">
                      "client_endpoint": email
                    </label>
                    <input
                      type="email"
                      required
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      className="w-full bg-black/60 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400 transition-all font-mono"
                      placeholder='"sam@openai.com"'
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider mb-1 text-[10px]">
                      "prompt_payload": message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      className="w-full bg-black/60 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400 transition-all font-mono resize-none"
                      placeholder='"Hey Vikram, we want to bring your agentic AI engineering expertise to our team..."'
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="w-full py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,245,255,0.25)] disabled:opacity-50"
                  >
                    {contactStatus === 'sending' ? (
                      <span>Transmitting Payload...</span>
                    ) : contactStatus === 'sent' ? (
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 size={15} /> Transmitted (200 OK)
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <Send size={14} /> Dispatch Request (Execute POST)
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StudioWorkbench;
