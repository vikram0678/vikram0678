import React, { useState } from 'react';
import { ArrowUpRight, Send, Copy, Check, CheckCircle2, GraduationCap, FileText, Cpu } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SpotlightCard from '../ui/SpotlightCard';
import DecryptedText from '../ui/DecryptedText';
import ArchitectureModal from '../ArchitectureModal';

const ThemeAgentOS = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState(null);

  const handleOpenModal = (project) => {
    setModalProject(project);
    setIsModalOpen(true);
  };

  const projects = [
    {
      title: 'GraphMind Agents',
      tag: 'MULTI-AGENT ORCHESTRATION',
      status: 'ONLINE 200 OK',
      latency: '42ms',
      desc: 'Autonomous multi-agent research and drafting engine orchestrated with LangGraph. Integrates human-in-the-loop approval gates, real-time WebSocket telemetry, and containerized Celery worker pools.',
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
    <div className="min-h-screen bg-[#06080f] text-slate-100 font-sans pt-20 pb-16 px-4 sm:px-6 lg:px-8 selection:bg-cyan-500/20 selection:text-cyan-200">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header / Hero Section */}
        <section className="pt-6 pb-4 border-b border-slate-800/80">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-emerald-500/30 font-mono text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <DecryptedText 
                  text="AI SYSTEMS ENGINEER // LANGGRAPH & RAG" 
                  speed={35} 
                  maxIterations={12} 
                  className="text-emerald-400 font-bold" 
                />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-mono">
                Vikram Nandimandalam
              </h1>
              <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
                Building production-grade autonomous agent systems, high-throughput RAG retrieval pipelines, and low-latency LLM serving infrastructure.
              </p>
            </div>

            {/* Quick Action Pills */}
            <div className="flex flex-wrap md:flex-col gap-2.5 font-mono text-xs shrink-0">
              <a
                href="#projects"
                onClick={() => handleOpenModal(projects[0])}
                className="px-4 py-2.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-300 font-semibold transition-all flex items-center gap-2 cursor-pointer shadow-sm shadow-cyan-500/10"
              >
                <Cpu size={14} className="text-cyan-400" />
                <span>Architecture RFC (GraphMind)</span>
              </a>

              <a
                href="https://drive.google.com/drive/folders/12345" 
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-emerald-500/40 text-slate-200 hover:text-emerald-300 transition-all flex items-center gap-2 cursor-pointer"
              >
                <FileText size={14} className="text-emerald-400" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                onClick={copyEmail}
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/vikram0678"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <FaGithub size={14} />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/nandimandalam-vikram/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#0077b5] text-slate-300 hover:text-[#0077b5] transition-all flex items-center justify-center gap-2"
                >
                  <FaLinkedin size={14} className="text-[#0077b5]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-500 uppercase">Core Focus</span>
              <div className="font-bold text-slate-200 mt-0.5">Multi-Agent Systems</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-500 uppercase">Vector Recall</span>
              <div className="font-bold text-emerald-400 mt-0.5">99.4% Precision</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-500 uppercase">Average Latency</span>
              <div className="font-bold text-cyan-300 mt-0.5">&lt; 35ms Async</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-500 uppercase">Status</span>
              <div className="font-bold text-purple-300 mt-0.5">Open For Roles</div>
            </div>
          </div>
        </section>

        {/* Section 1: Active Deployed Projects */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Deployed Checkpoints</span>
              <h2 className="text-2xl font-bold font-mono text-white mt-1">Production Architectures</h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
              {['ALL', 'LANGGRAPH', 'MCP', 'RAG'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {filteredProjects.map((p, idx) => (
              <SpotlightCard
                key={idx}
                className="p-6 space-y-4 group"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                      {p.tag}
                    </span>
                    <h3 className="text-xl font-bold font-mono text-white group-hover:text-cyan-300 transition-colors">
                      {p.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px]">
                      {p.status}
                    </span>
                    <span className="text-slate-500">|</span>
                    <span className="text-slate-400">P95: {p.latency}</span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed font-sans">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {p.tech.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs font-mono text-cyan-300/90">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 text-xs font-mono">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleOpenModal(p)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-600/30 transition-all font-semibold cursor-pointer"
                    >
                      <Cpu size={13} className="text-cyan-400" />
                      <span>Architecture RFC & Benchmarks</span>
                    </button>
                    <span className="text-slate-500 hidden sm:inline">• Checkpoint Verified</span>
                  </div>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-white transition-all cursor-pointer"
                  >
                    <FaGithub size={13} />
                    <span>View Repository</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Section 2: Trained Weights & Layer Matrix (Skills) */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Weights Matrix</span>
            <h2 className="text-2xl font-bold font-mono text-white mt-1">Trained Technical Stack</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((group, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-white uppercase">{group.cat}</span>
                  <span className="text-[10px] font-mono text-emerald-400">Optimal</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-xs font-mono text-slate-300">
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
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Model Specification</span>
            <h2 className="text-2xl font-bold font-mono text-white mt-1">System Architecture & Bio</h2>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-5">
            <p className="text-slate-300 text-sm leading-relaxed">
              I am an AI Engineer passionate about solving tough engineering challenges across multi-agent orchestration, REST APIs, and scalable machine learning pipelines. With a strong foundation in Computer Science and Engineering, I focus on turning experimental GenAI concepts into deterministic, production-grade software.
            </p>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 shrink-0 mt-0.5">
                <GraduationCap size={20} className="text-cyan-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">Foundation Training Checkpoint</span>
                <div className="text-sm font-bold font-mono text-white mt-0.5">
                  B.Tech in Computer Science and Engineering (2022 - 2026)
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Aditya College of Engineering and Technology • Strong grounding in Data Structures, Distributed Computing, and Deep Learning algorithms.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact / API Gateway */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Handshake Gateway</span>
            <h2 className="text-2xl font-bold font-mono text-white mt-1">Initiate Contact</h2>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-slate-800 max-w-2xl mx-auto">
            <form onSubmit={handleContact} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-[10px] uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] uppercase mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] uppercase mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400 resize-none"
                  placeholder="Tell me about your AI engineering project or opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={contactStatus === 'sending'}
                className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {contactStatus === 'sending' ? (
                  <span>Sending Message...</span>
                ) : contactStatus === 'sent' ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} /> Message Transmitted (200 OK)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Send size={14} /> Send Inquiry
                  </span>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Global Architecture RFC & Telemetry Modal */}
        <ArchitectureModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          project={modalProject}
        />

      </div>
    </div>
  );
};

export default ThemeAgentOS;
