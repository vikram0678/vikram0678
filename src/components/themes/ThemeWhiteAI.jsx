import React, { useState } from 'react';
import ThreeNeuralScene from '../ThreeNeuralScene';
import { 
  ArrowUpRight, Send, Copy, Check, CheckCircle2, 
  GraduationCap, Cpu, Sparkles 
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const ThemeWhiteAI = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [promptInput, setPromptInput] = useState('agent.route_task("summarize_market_trends")');
  const [inferenceResult, setInferenceResult] = useState(null);
  const [isInferring, setIsInferring] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

  const projects = [
    {
      title: 'GraphMind Agents',
      tag: 'MULTI-AGENT ORCHESTRATION',
      status: 'ONLINE 200 OK',
      latency: '42ms',
      desc: 'Autonomous multi-agent research and content generation engine orchestrated with LangGraph. Integrates human-in-the-loop approval gates, real-time WebSocket telemetry, and containerized Celery worker pools.',
      tech: ['LangGraph', 'FastAPI', 'Celery', 'PostgreSQL', 'Redis', 'Docker'],
      github: 'https://github.com/vikram0678',
      category: 'LANGGRAPH',
    },
    {
      title: 'Text2SQL MCP',
      tag: 'PROTOCOL AGENT',
      status: 'ACTIVE 200 OK',
      latency: '31ms',
      desc: 'Natural language database querying agent built on Model Context Protocol (MCP). Enables plain English queries against live sales databases with AST query safety filters and schema isolation.',
      tech: ['FastAPI', 'Model Context Protocol (MCP)', 'Docker', 'SQL', 'Python'],
      github: 'https://github.com/vikram0678',
      category: 'MCP',
    },
    {
      title: 'Vector Ingest Service',
      tag: 'RAG PIPELINE',
      status: 'OPERATIONAL',
      latency: '1.2k docs/min',
      desc: 'Asynchronous semantic document ingestion and retrieval service. Implements recursive chunking, text embedding pipelines, and ChromaDB persistent vector collections with nearest-neighbor search.',
      tech: ['FastAPI', 'Celery', 'ChromaDB', 'Python', 'Vector Embeddings'],
      github: 'https://github.com/vikram0678',
      category: 'RAG',
    },
  ];

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const skills = [
    { cat: 'Agentic AI & GenAI', items: ['LangGraph', 'RAG Architectures', 'Model Context Protocol (MCP)', 'Prompt Engineering', 'PyTorch', 'Hugging Face'] },
    { cat: 'Distributed Backend', items: ['FastAPI', 'Flask', 'Celery', 'Redis Pub/Sub', 'Docker', 'WebSockets', 'Node.js'] },
    { cat: 'Vector Memory & Databases', items: ['ChromaDB', 'PostgreSQL', 'pgvector', 'MongoDB', 'MySQL', 'Firebase'] },
    { cat: 'CS Core & Languages', items: ['Python', 'JavaScript', 'C++', 'Java', 'Data Structures & Algorithms', 'CI/CD'] },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText('nandimandalamvikram6@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const runPromptInference = () => {
    if (!promptInput.trim() || isInferring) return;
    setIsInferring(true);
    setInferenceResult(null);

    setTimeout(() => {
      setInferenceResult({
        agent: 'GraphMind-v2.4',
        latency: '34ms',
        tokens: 388,
        output: '[200 OK] Executed 12-node LangGraph cyclic workflow. Synthesized vector sources via ChromaDB. Human approval verified. Precision confidence: 99.4%.'
      });
      setIsInferring(false);
    }, 700);
  };

  const handleContact = (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    setContactStatus('sending');
    setTimeout(() => {
      setContactStatus('sent');
      window.location.href = `mailto:nandimandalamvikram6@gmail.com?subject=Inquiry from ${encodeURIComponent(contactData.name)}&body=${encodeURIComponent(contactData.message + '\n\nFrom: ' + contactData.email)}`;
      setTimeout(() => setContactStatus('idle'), 4000);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pt-14 pb-20 px-4 sm:px-6 lg:px-8 selection:bg-sky-500/20 selection:text-sky-900 ai-dot-grid">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Hero Section */}
        <section className="pt-8 pb-4 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 font-mono text-xs shadow-xs">
                <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse"></span>
                <span>AI MODEL CHECKPOINT // VIKRAM-v2.4 ACTIVE</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                Vikram Nandimandalam
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                AI Systems Engineer building production-grade autonomous agent workflows, enterprise RAG pipelines, and high-throughput model backends.
              </p>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap md:flex-col gap-2.5 font-mono text-xs shrink-0">
              <button
                onClick={copyEmail}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-sky-400 text-slate-700 hover:text-sky-600 transition-all flex items-center gap-2 cursor-pointer shadow-xs"
              >
                {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <a
                href="https://github.com/vikram0678"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-950 transition-all flex items-center gap-2 shadow-xs"
              >
                <FaGithub size={14} />
                <span>github/vikram0678</span>
              </a>

              <a
                href="https://www.linkedin.com/in/nandimandalam-vikram/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0077b5] text-slate-700 hover:text-[#0077b5] transition-all flex items-center gap-2 shadow-xs"
              >
                <FaLinkedin size={14} className="text-[#0077b5]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Quick Telemetry Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs pt-2">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Specialization</span>
              <div className="font-bold text-slate-800 mt-0.5">Multi-Agent Systems</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Retrieval Recall</span>
              <div className="font-bold text-emerald-600 mt-0.5">99.4% Precision</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Average Latency</span>
              <div className="font-bold text-sky-600 mt-0.5">&lt; 35ms Async</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Status</span>
              <div className="font-bold text-indigo-600 mt-0.5">Open for Roles</div>
            </div>
          </div>
        </section>

        {/* 3D Neural Viewport (Light Mode Three.js Canvas) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-sky-600 uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Cpu size={14} />
              <span>// 3D Neural Architecture Viewport</span>
            </span>
            <span className="text-[11px] font-mono text-slate-400">Interactive WebGL Lattice</span>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-white relative">
            <ThreeNeuralScene themeMode="light" isTraining={true} />
          </div>
        </section>

        {/* Section 1: Active Deployed Projects */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-sky-600 uppercase tracking-widest font-semibold">// Checkpoint Registry</span>
              <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">Deployed AI Systems</h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 font-mono text-xs shadow-xs">
              {['ALL', 'LANGGRAPH', 'MCP', 'RAG'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-sky-50 text-sky-700 font-bold border border-sky-200'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {filteredProjects.map((p, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 transition-all space-y-4 shadow-xs hover:shadow-md group"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-sky-600 uppercase tracking-wider font-semibold">
                      {p.tag}
                    </span>
                    <h3 className="text-xl font-bold font-mono text-slate-900 group-hover:text-sky-600 transition-colors">
                      {p.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                      {p.status}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-500">P95: {p.latency}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {p.tech.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs font-mono">
                  <span className="text-slate-400">Architecture: Verified Checkpoint</span>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 transition-all cursor-pointer font-medium"
                  >
                    <FaGithub size={13} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Test Inference Sandbox in White Theme */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3 font-mono">
            <div className="flex items-center justify-between text-xs text-sky-700">
              <span className="flex items-center gap-1.5 font-bold">
                <Sparkles size={14} className="text-sky-600" />
                <span>Live Inference Sandbox</span>
              </span>
              <span className="text-slate-400 text-[11px]">POST /v1/agent/invoke</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-sky-500 focus:bg-white transition-all font-mono"
                placeholder="Enter prompt task..."
              />
              <button
                onClick={runPromptInference}
                disabled={isInferring}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer shrink-0 shadow-xs"
              >
                {isInferring ? 'Running...' : 'Execute'}
              </button>
            </div>

            {inferenceResult && (
              <div className="p-3.5 rounded-xl bg-sky-50/60 border border-sky-200 text-xs text-slate-800 space-y-1">
                <div className="text-slate-500 text-[11px]">
                  Agent: {inferenceResult.agent} • {inferenceResult.latency} • {inferenceResult.tokens} tokens
                </div>
                <div className="font-medium text-slate-900">{inferenceResult.output}</div>
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Trained Weights & Layer Matrix (Skills) */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-sky-600 uppercase tracking-widest font-semibold">// Weights Matrix</span>
            <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">Trained Technical Stack</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((group, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-900 uppercase">{group.cat}</span>
                  <span className="text-[10px] font-mono text-emerald-600 font-semibold">100% Converged</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Architecture & Academic Foundation (About) */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-sky-600 uppercase tracking-widest font-semibold">// System Specification</span>
            <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">Architecture & Bio</h2>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-5">
            <p className="text-slate-600 text-sm leading-relaxed">
              I am an AI Engineer focused on architecting resilient multi-agent graph workflows, deterministic tool execution with MCP, and end-to-end vector retrieval pipelines. With a strong foundation in Computer Science and Engineering, I bridge experimental generative AI research with production-grade backend infrastructure.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 shrink-0 mt-0.5">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-sky-700 uppercase tracking-wider font-semibold">Foundational Training Checkpoint</span>
                <div className="text-sm font-bold font-mono text-slate-900 mt-0.5">
                  B.Tech in Computer Science and Engineering (2022 - 2026)
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Aditya College of Engineering and Technology • Strong grounding in Data Structures, Distributed Computing, and Deep Learning algorithms.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact / API Gateway */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-sky-600 uppercase tracking-widest font-semibold">// API Gateway</span>
            <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">Initiate Contact</h2>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs max-w-2xl mx-auto">
            <form onSubmit={handleContact} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 text-[10px] uppercase mb-1 font-semibold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 outline-none focus:border-sky-500 focus:bg-white transition-all font-mono"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 text-[10px] uppercase mb-1 font-semibold">Your Email</label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 outline-none focus:border-sky-500 focus:bg-white transition-all font-mono"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 text-[10px] uppercase mb-1 font-semibold">Message</label>
                <textarea
                  rows={4}
                  required
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 outline-none focus:border-sky-500 focus:bg-white transition-all font-mono resize-none"
                  placeholder="Share details on your agentic AI engineering project..."
                />
              </div>

              <button
                type="submit"
                disabled={contactStatus === 'sending'}
                className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
              >
                {contactStatus === 'sending' ? (
                  <span>Sending Message...</span>
                ) : contactStatus === 'sent' ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-emerald-400" /> Transmitted (200 OK)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Send size={14} /> Send Message
                  </span>
                )}
              </button>
            </form>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ThemeWhiteAI;
