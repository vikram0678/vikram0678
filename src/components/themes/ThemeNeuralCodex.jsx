import React, { useState } from 'react';
import { 
  Terminal, ArrowUpRight, Copy, Check, GraduationCap 
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const ThemeNeuralCodex = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [promptInput, setPromptInput] = useState('agent.route_task("summarize_sales_q3")');
  const [consoleOutput, setConsoleOutput] = useState(null);
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

  const copyEmail = () => {
    navigator.clipboard.writeText('nandimandalamvikram6@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const executeCommand = () => {
    if (!promptInput.trim()) return;
    setConsoleOutput({
      exec: promptInput,
      time: '34ms',
      status: 'HTTP 200 OK',
      res: 'LangGraph node dispatch complete. Tool calling schema verified. Result returned.'
    });
  };

  const handleContact = (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    setContactStatus('sending');
    setTimeout(() => {
      setContactStatus('sent');
      window.location.href = `mailto:nandimandalamvikram6@gmail.com?subject=Terminal Inquiry from ${encodeURIComponent(contactData.name)}&body=${encodeURIComponent(contactData.message + '\n\nFrom: ' + contactData.email)}`;
      setTimeout(() => setContactStatus('idle'), 4000);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#070b09] text-emerald-400 font-mono pt-20 pb-16 px-3 sm:px-6 selection:bg-emerald-500/30 selection:text-emerald-100">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Ticker Bar */}
        <div className="p-3 rounded-xl bg-black/90 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-white">NEURAL_CODEX // VIKRAM-ENGINEER-v2.4</span>
            <span className="text-emerald-700">|</span>
            <span className="text-emerald-300">GPU: 8x H100 SXM5</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-emerald-500">
            <span>UPTIME: 99.98%</span>
            <span>LATENCY: 34ms</span>
            <button
              onClick={copyEmail}
              className="px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center gap-1 cursor-pointer"
            >
              {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
              <span>{copiedEmail ? 'COPIED' : 'COPY EMAIL'}</span>
            </button>
          </div>
        </div>

        {/* 3-Column Terminal Matrix Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Column 1: Model Specification & Foundation (About) (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl bg-black/70 border border-emerald-500/25 space-y-4 shadow-xl">
              <div className="border-b border-emerald-950 pb-2 flex justify-between items-center text-xs">
                <span className="text-emerald-300 font-bold">// 01_SYSTEM_PROFILE</span>
                <span className="text-emerald-600">ID: VN-0678</span>
              </div>

              <div>
                <h1 className="text-2xl font-bold text-white">Vikram Nandimandalam</h1>
                <p className="text-xs text-emerald-400 mt-1">AI Systems & LLM Pipeline Architect</p>
              </div>

              <p className="text-xs text-emerald-300/80 leading-relaxed font-sans">
                Engineering multi-agent graph workflows with LangGraph, deterministic protocol servers with MCP, and high-throughput vector ingestion with ChromaDB and Celery.
              </p>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1 text-xs">
                <div className="text-[10px] text-emerald-400 uppercase font-bold flex items-center gap-1">
                  <GraduationCap size={13} />
                  <span>TRAINING_FOUNDATION</span>
                </div>
                <div className="text-white font-bold">B.Tech Computer Science & Engineering</div>
                <div className="text-[11px] text-emerald-400/80">Aditya College of Engineering & Technology (2022-2026)</div>
              </div>

              <div className="space-y-1.5 pt-1 text-xs">
                <div className="flex justify-between border-b border-emerald-950/60 pb-1">
                  <span className="text-emerald-600">STATE:</span>
                  <span className="text-emerald-300">ACTIVE [200 OK]</span>
                </div>
                <div className="flex justify-between border-b border-emerald-950/60 pb-1">
                  <span className="text-emerald-600">SPECIALIZATION:</span>
                  <span className="text-emerald-300">Agentic RAG & MCP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-600">CHANNELS:</span>
                  <div className="flex gap-2">
                    <a href="https://github.com/vikram0678" target="_blank" rel="noreferrer" className="text-white hover:text-emerald-300">
                      <FaGithub size={14} />
                    </a>
                    <a href="https://www.linkedin.com/in/nandimandalam-vikram/" target="_blank" rel="noreferrer" className="text-white hover:text-emerald-300">
                      <FaLinkedin size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Weights & Skills Matrix */}
            <div className="p-5 rounded-2xl bg-black/70 border border-emerald-500/25 space-y-3 shadow-xl">
              <div className="border-b border-emerald-950 pb-2 text-xs font-bold text-emerald-300">
                // 02_TENSOR_WEIGHTS_STACK
              </div>

              {[
                { label: 'GENAI_AGENTIC', items: ['LangGraph', 'RAG Pipelines', 'MCP', 'PyTorch', 'Hugging Face'] },
                { label: 'BACKEND_SERVING', items: ['FastAPI', 'Celery', 'Redis', 'Docker', 'WebSockets'] },
                { label: 'VECTOR_MEMORY', items: ['ChromaDB', 'PostgreSQL', 'pgvector', 'MongoDB'] },
                { label: 'CORE_LANGUAGES', items: ['Python', 'JavaScript', 'C++', 'Java', 'DSA'] },
              ].map((grp, i) => (
                <div key={i} className="space-y-1">
                  <span className="text-[10px] text-emerald-600 font-bold">{grp.label}</span>
                  <div className="flex flex-wrap gap-1">
                    {grp.items.map((it, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-800 text-[11px] text-emerald-300">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Deployed Endpoints & Live Runner (Projects) (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-black/70 border border-emerald-500/25 space-y-4 shadow-xl">
              <div className="border-b border-emerald-950 pb-2 flex justify-between items-center text-xs font-bold text-emerald-300">
                <span>// 03_DEPLOYED_ENDPOINTS</span>
                <span className="text-emerald-600">3 ACTIVE</span>
              </div>

              {[
                {
                  id: 'CHK_2.4',
                  name: 'GraphMind Agents',
                  desc: 'Multi-agent research engine with human-approval gates and Celery workers.',
                  tech: ['LangGraph', 'FastAPI', 'Celery', 'PostgreSQL', 'Docker'],
                  github: 'https://github.com/vikram0678',
                  lat: '42ms',
                },
                {
                  id: 'CHK_1.8',
                  name: 'Text2SQL MCP',
                  desc: 'Natural language database agent built on Model Context Protocol (MCP) with AST safety.',
                  tech: ['FastAPI', 'MCP', 'Docker', 'SQL', 'Python'],
                  github: 'https://github.com/vikram0678',
                  lat: '31ms',
                },
                {
                  id: 'CHK_1.2',
                  name: 'Vector Ingest Service',
                  desc: 'Asynchronous semantic document ingestion and vector retrieval pipeline with ChromaDB.',
                  tech: ['FastAPI', 'Celery', 'ChromaDB', 'Python'],
                  github: 'https://github.com/vikram0678',
                  lat: '1.2k/min',
                },
              ].map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-emerald-900/60 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white">[{p.id}] {p.name}</span>
                    <span className="text-[10px] text-emerald-400">{p.lat}</span>
                  </div>
                  <p className="text-xs text-emerald-300/80 font-sans leading-relaxed">{p.desc}</p>
                  <div className="flex justify-between items-center pt-1 text-[11px]">
                    <div className="flex gap-1 flex-wrap">
                      {p.tech.map((t, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-400 text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a href={p.github} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-white flex items-center gap-1">
                      <span>REPO</span>
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Terminal Execution Console */}
            <div className="p-5 rounded-2xl bg-black border border-emerald-500/40 space-y-3 shadow-xl">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Terminal size={14} />
                <span>INFERENCE_QUERY_EXEC</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-emerald-800 rounded-lg px-3 py-2 text-xs text-emerald-300 outline-none focus:border-emerald-400"
                />
                <button
                  onClick={executeCommand}
                  className="px-4 py-2 rounded-lg bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  EXEC
                </button>
              </div>

              {consoleOutput && (
                <div className="p-3 rounded-lg bg-slate-950 border border-emerald-800 text-[11px] space-y-1">
                  <div className="text-emerald-600">EXEC: {consoleOutput.exec} ({consoleOutput.time})</div>
                  <div className="text-white font-bold">{consoleOutput.status}</div>
                  <div className="text-emerald-300">{consoleOutput.res}</div>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Handshake Gateway (Contact) (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="p-5 rounded-2xl bg-black/70 border border-emerald-500/25 space-y-4 shadow-xl">
              <div className="border-b border-emerald-950 pb-2 text-xs font-bold text-emerald-300">
                // 04_API_GATEWAY_SEND
              </div>

              <form onSubmit={handleContact} className="space-y-3 text-xs">
                <div>
                  <label className="block text-emerald-600 text-[10px] mb-1">CLIENT_NAME</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-lg px-3 py-2 text-emerald-300 outline-none focus:border-emerald-400"
                    placeholder="Alan Turing"
                  />
                </div>

                <div>
                  <label className="block text-emerald-600 text-[10px] mb-1">CLIENT_ENDPOINT</label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-lg px-3 py-2 text-emerald-300 outline-none focus:border-emerald-400"
                    placeholder="alan@turing.ai"
                  />
                </div>

                <div>
                  <label className="block text-emerald-600 text-[10px] mb-1">PROMPT_PAYLOAD</label>
                  <textarea
                    rows={4}
                    required
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-emerald-900 rounded-lg px-3 py-2 text-emerald-300 outline-none focus:border-emerald-400 resize-none"
                    placeholder="Enter message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactStatus === 'sending'}
                  className="w-full py-2.5 rounded-lg bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {contactStatus === 'sending' ? (
                    <span>DISPATCHING...</span>
                  ) : contactStatus === 'sent' ? (
                    <span>TRANSMITTED [200 OK]</span>
                  ) : (
                    <span>DISPATCH_POST</span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ThemeNeuralCodex;
