import React, { useState } from 'react';
import ThreeNeuralScene from '../ThreeNeuralScene';
import { 
  Send, Copy, Check, GraduationCap, ArrowUpRight, CheckCircle2 
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const ThemeSynaptic3D = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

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
    <div className="relative min-h-screen bg-[#04060d] text-slate-100 font-sans selection:bg-cyan-500/25 selection:text-cyan-200">
      {/* Background 3D Three.js Neural Synapse Core */}
      <div className="fixed inset-0 z-0 opacity-75">
        <ThreeNeuralScene isTraining={true} learningRate={0.001} />
      </div>

      {/* Floating Spatial Navigation Dock */}
      <nav className="fixed top-20 left-1/2 -translate-x-1/2 z-40 px-3 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/25 backdrop-blur-2xl shadow-xl flex items-center gap-1 font-mono text-xs">
        {[
          { id: 'hero', label: '// Overview' },
          { id: 'architecture', label: '// Architecture' },
          { id: 'checkpoints', label: '// Checkpoints' },
          { id: 'skills', label: '// Weights' },
          { id: 'contact', label: '// Handshake' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveSection(item.id);
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
              activeSection === item.id
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Content Container (Layered on top of 3D) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-36 pb-24 space-y-28">
        
        {/* Hero Section */}
        <section id="hero" className="min-h-[70vh] flex flex-col items-center justify-center text-center">
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-950/70 border border-cyan-500/25 backdrop-blur-2xl shadow-2xl max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>NEURAL MATRIX // VIKRAM-v2.4</span>
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-mono">
              Vikram Nandimandalam
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
              AI Engineer engineering autonomous multi-agent systems, enterprise RAG pipelines, and high-performance LLM infrastructure.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 font-mono text-xs">
              <button
                onClick={copyEmail}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-bold hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,245,255,0.3)]"
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <a
                href="https://github.com/vikram0678"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-all flex items-center gap-2"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/nandimandalam-vikram/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-[#0077b5] text-slate-300 hover:text-[#0077b5] transition-all flex items-center gap-2"
              >
                <FaLinkedin size={14} className="text-[#0077b5]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 1: Architecture (About) */}
        <section id="architecture" className="space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950/75 border border-cyan-500/20 backdrop-blur-2xl space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Model Architecture</span>
                <h2 className="text-2xl font-bold font-mono text-white mt-1">System Profile & Directives</h2>
              </div>
              <span className="font-mono text-xs text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                CONVERGED
              </span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Specialized in productionizing AI agents through cyclic graph workflows, human-in-the-loop approvals, and secure protocol agents with Model Context Protocol (MCP).
            </p>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mt-0.5">
                <GraduationCap size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase">Foundation Training</span>
                <h4 className="font-bold text-white text-sm font-mono mt-0.5">
                  B.Tech in Computer Science and Engineering (2022 - 2026)
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Aditya College of Engineering and Technology • Focus on Distributed Systems, Graph Theory, and Deep Learning Algorithms.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Checkpoints (Projects) */}
        <section id="checkpoints" className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Checkpoint Registry</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white">Deployed Inference Pipelines</h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {[
              {
                version: 'v2.4',
                title: 'GraphMind Agents',
                status: 'ONLINE 200 OK • 42ms',
                desc: 'Multi-agent research and content generation engine with human-approval gates, WebSockets, and Celery worker pools.',
                tech: ['LangGraph', 'FastAPI', 'Celery', 'PostgreSQL', 'Redis', 'Docker'],
                github: 'https://github.com/vikram0678',
              },
              {
                version: 'v1.8',
                title: 'Text2SQL MCP',
                status: 'ACTIVE 200 OK • 31ms',
                desc: 'Natural language database querying agent built on Model Context Protocol (MCP) with AST validation safeguards.',
                tech: ['FastAPI', 'Model Context Protocol', 'Docker', 'SQL', 'Python'],
                github: 'https://github.com/vikram0678',
              },
              {
                version: 'v1.2',
                title: 'Vector Ingest Service',
                status: 'OPERATIONAL • 1.2k docs/min',
                desc: 'Asynchronous semantic document ingestion and retrieval service featuring ChromaDB vector collections.',
                tech: ['FastAPI', 'Celery', 'ChromaDB', 'Python', 'Vector Embeddings'],
                github: 'https://github.com/vikram0678',
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-slate-950/75 border border-slate-800 hover:border-cyan-500/30 backdrop-blur-2xl transition-all space-y-4 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">CHECKPOINT {p.version}</span>
                    <h3 className="text-xl font-bold font-mono text-white">{p.title}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono">
                    {p.status}
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">{p.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 text-xs font-mono transition-all"
                  >
                    <FaGithub size={14} />
                    <span>View Repository</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Weights & Skills */}
        <section id="skills" className="space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950/75 border border-cyan-500/20 backdrop-blur-2xl space-y-6 shadow-2xl">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Tensor Weights</span>
              <h2 className="text-2xl font-bold font-mono text-white mt-1">Trained Technical Stack</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Generative AI & Agents', items: ['LangGraph', 'RAG Pipelines', 'MCP Protocol', 'Prompt Engineering', 'PyTorch', 'Hugging Face'] },
                { title: 'Distributed Backend', items: ['FastAPI', 'Flask', 'Celery', 'Redis', 'Docker', 'WebSockets', 'Node.js'] },
                { title: 'Vector Stores & Memory', items: ['ChromaDB', 'PostgreSQL', 'pgvector', 'MongoDB', 'MySQL', 'Firebase'] },
                { title: 'Languages & CS Core', items: ['Python', 'JavaScript', 'C++', 'Java', 'Data Structures & Algorithms', 'CI/CD'] },
              ].map((cat, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                  <span className="text-xs font-mono font-bold text-white uppercase">{cat.title}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((it, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Contact / Handshake */}
        <section id="contact" className="space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950/80 border border-cyan-500/25 backdrop-blur-2xl space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Handshake Gateway</span>
              <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white">Initiate Direct Connection</h2>
            </div>

            <form onSubmit={handleContact} className="space-y-4 max-w-xl mx-auto font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-[10px] uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400"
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
                    className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400"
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
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 outline-none focus:border-cyan-400 resize-none"
                  placeholder="Share details on your agentic AI engineering project..."
                />
              </div>

              <button
                type="submit"
                disabled={contactStatus === 'sending'}
                className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
              >
                {contactStatus === 'sending' ? (
                  <span>Transmitting...</span>
                ) : contactStatus === 'sent' ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} /> Transmitted (200 OK)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Send size={14} /> Send Handshake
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

export default ThemeSynaptic3D;
