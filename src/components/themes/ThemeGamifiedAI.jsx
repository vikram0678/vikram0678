import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Swords, Zap, Target, 
  Send, Copy, Check, CheckCircle2, Volume2, VolumeX, ArrowUpRight, 
  Flame, Lock, Unlock, Play, GraduationCap
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { 
  playClickSound, playHoverSound, playUnlockSound, 
  playMissionSound, toggleSound, isSoundEnabled 
} from '../../utils/soundEffects';

const ThemeGamifiedAI = () => {
  const [activeTab, setActiveTab] = useState('missions');
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  // Selected Agent for Mission briefing
  const [selectedAgentIndex, setSelectedAgentIndex] = useState(0);

  // Skill Tree state
  const [unlockedSkills, setUnlockedSkills] = useState({
    langgraph: true,
    rag: true,
    mcp: true,
    fastapi: true,
    chromadb: true,
    celery: true,
    pytorch: true,
    docker: true,
  });

  // Arena Battle Simulation state
  const [arenaInput, setArenaInput] = useState('Synthesize 10,000 vector embeddings and trigger LangGraph approval gate');
  const [battleLogs, setBattleLogs] = useState([
    { id: 1, type: 'init', text: '[SYSTEM_INIT] Neural Battle Arena Loaded. Agent Vikram-v2.4 ready.' },
    { id: 2, type: 'info', text: '[TELEMETRY] NVIDIA H100 SXM5 online. Context capacity: 128k.' }
  ]);
  const [isBattling, setIsBattling] = useState(false);
  const [agentEnergy, setAgentEnergy] = useState(100);

  // Contact State
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle');

  // Deployed Project Agents
  const agents = [
    {
      id: 'agent-01',
      codeName: 'OPERATION: GRAPHMIND',
      title: 'GraphMind Agents',
      classType: 'Stateful Multi-Agent Swarm',
      rank: 'S-TIER CHECKPOINT v2.4',
      status: 'ONLINE [200 OK]',
      difficulty: 'HARD // CYCLIC GRAPH',
      powerLevel: 98,
      latency: '42ms',
      tokens: '64k',
      summary: 'Autonomous research and content generation engine with human-in-the-loop approval gates, WebSockets, and asynchronous Celery workers.',
      perks: ['Cyclic StateGraph', 'WebSocket Live Streaming', 'Human Approval Checkpoint', 'PostgreSQL State Persistence'],
      tech: ['LangGraph', 'FastAPI', 'Celery', 'PostgreSQL', 'Redis', 'Docker'],
      github: 'https://github.com/vikram0678',
    },
    {
      id: 'agent-02',
      codeName: 'OPERATION: TEXT2SQL',
      title: 'Text2SQL MCP Agent',
      classType: 'Deterministic Protocol Agent',
      rank: 'A-TIER CHECKPOINT v1.8',
      status: 'ACTIVE [200 OK]',
      difficulty: 'MEDIUM // AST VALIDATION',
      powerLevel: 94,
      latency: '31ms',
      tokens: '32k',
      summary: 'Natural language to SQL agent enabling non-technical users to query enterprise sales databases with AST query safety and prompt isolation.',
      perks: ['MCP v1.0 Standard Protocol', 'Deterministic AST Validation', 'Prompt Injection Isolation', 'Dynamic Schema Introspection'],
      tech: ['FastAPI', 'Model Context Protocol (MCP)', 'Docker', 'SQL', 'Python'],
      github: 'https://github.com/vikram0678',
    },
    {
      id: 'agent-03',
      codeName: 'OPERATION: VECTOR_INGEST',
      title: 'Vector Ingest Pipeline',
      classType: 'Semantic Embedding Service',
      rank: 'A-TIER CHECKPOINT v1.2',
      status: 'OPERATIONAL',
      difficulty: 'MEDIUM // HIGH THROUGHPUT',
      powerLevel: 92,
      latency: '1.2k docs/min',
      tokens: '128k',
      summary: 'High-throughput asynchronous RAG pipeline for document ingestion, recursive semantic chunking, and ChromaDB vector indexing.',
      perks: ['Recursive Chunking', 'Cosine Similarity Nearest-Neighbor', 'Asynchronous Task Queue', 'Persistent Embeddings'],
      tech: ['FastAPI', 'Celery', 'ChromaDB', 'Python', 'Vector Search'],
      github: 'https://github.com/vikram0678',
    },
  ];

  // Tech Talent Tree Nodes
  const talentTree = [
    { id: 'langgraph', name: 'LangGraph Mastery', branch: 'Agentic Core', level: 'Level Max', desc: 'Cyclic graph nodes, conditional routing, state reduction, checkpointing' },
    { id: 'rag', name: 'Advanced RAG & Hybrid Search', branch: 'Knowledge Latent', level: 'Level Max', desc: 'Semantic chunking, cosine retrieval, hybrid BM25 + dense re-ranking' },
    { id: 'mcp', name: 'Model Context Protocol', branch: 'Tool Protocol', level: 'Level Max', desc: 'Schema introspection, safe RPC execution, AST sql guardrails' },
    { id: 'fastapi', name: 'FastAPI High-Throughput', branch: 'Serving Engine', level: 'Level Max', desc: 'Async coroutines, Pydantic v2 schemas, background task worker bridges' },
    { id: 'chromadb', name: 'ChromaDB Vector Index', branch: 'Knowledge Latent', level: 'Level Max', desc: 'Persistent HNSW indexing, multi-tenant vector collections' },
    { id: 'celery', name: 'Celery & Redis Queues', branch: 'Serving Engine', level: 'Level Max', desc: 'Distributed task broker, message serialization, Redis pub/sub' },
    { id: 'pytorch', name: 'PyTorch & Transformers', branch: 'Model Weights', level: 'Level 85', desc: 'Cross-attention heads, tensor backprop, Hugging Face pipelines' },
    { id: 'docker', name: 'Docker Containerization', branch: 'Infrastructure', level: 'Level Max', desc: 'Multi-stage Dockerfiles, Docker Compose orchestrations, microservices' },
  ];

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playClickSound();
  };

  const copyEmail = () => {
    playClickSound();
    navigator.clipboard.writeText('nandimandalamvikram6@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const toggleSkill = (id) => {
    playUnlockSound();
    setUnlockedSkills(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const runArenaBattle = () => {
    if (!arenaInput.trim() || isBattling) return;
    playMissionSound();
    setIsBattling(true);

    const step1 = { id: Date.now(), type: 'action', text: `❯ [DISPATCH] Invoking ${agents[selectedAgentIndex].title} with task: "${arenaInput}"` };
    setBattleLogs(prev => [...prev.slice(-4), step1]);

    setTimeout(() => {
      const step2 = { id: Date.now() + 1, type: 'exec', text: `❯ [INFERENCE] LangGraph state graph traversed. 8 nodes executed. 0 hallucination errors.` };
      setBattleLogs(prev => [...prev.slice(-4), step2]);
      setAgentEnergy(prev => Math.max(15, prev - 12));

      setTimeout(() => {
        const step3 = { id: Date.now() + 2, type: 'success', text: `❯ [VICTORY] Objective Complete in 38ms! Output verified with 99.4% confidence score.` };
        setBattleLogs(prev => [...prev.slice(-4), step3]);
        setIsBattling(false);
        playUnlockSound();
      }, 700);
    }, 600);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    playClickSound();
    setContactStatus('sending');

    setTimeout(() => {
      setContactStatus('sent');
      playUnlockSound();
      window.location.href = `mailto:nandimandalamvikram6@gmail.com?subject=Quest Inquiry from ${encodeURIComponent(contactData.name)}&body=${encodeURIComponent(contactData.message + '\n\nFrom: ' + contactData.email)}`;
      setTimeout(() => setContactStatus('idle'), 4000);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 pb-20 pt-16 px-3 sm:px-6 max-w-7xl mx-auto space-y-8 ai-dark-grid relative">
      
      {/* Ambient background glows */}
      <div className="fixed top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-20 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* 1. GAMIFIED TOP OPERATOR HUD */}
      <header className="p-5 sm:p-6 rounded-3xl bg-[#0d1527]/90 border border-slate-800/90 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl relative overflow-hidden">
        {/* Subtle holographic cyber accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          {/* Player Identity */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 shrink-0 font-mono font-bold text-xl border border-cyan-400/30">
              VN
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="px-2.5 py-0.5 rounded-md bg-cyan-950/70 text-cyan-300 font-bold border border-cyan-800/70 shadow-xs">
                  CLASS: AI SYSTEMS ARCHITECT
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-950/70 text-emerald-300 font-bold border border-emerald-800/70 shadow-xs">
                  LEVEL 88 // SENIOR CSE
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white">
                Vikram Nandimandalam
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 font-sans">
                Deploying autonomous multi-agent pipelines, deterministic MCP tools, and scalable RAG retrieval engines.
              </p>
            </div>
          </div>

          {/* Gamified Stat Bars (VRAM / Context Mana) & Audio Control */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-6 font-mono text-xs">
            {/* GPU Health Bar */}
            <div className="space-y-1 w-36">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Flame size={12} className="text-amber-400" /> GPU VRAM
                </span>
                <span className="text-slate-200 font-bold">80/80 GB</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full w-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              </div>
            </div>

            {/* Context Energy Bar */}
            <div className="space-y-1 w-36">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Zap size={12} className="text-cyan-400" /> CONTEXT
                </span>
                <span className="text-slate-200 font-bold">{agentEnergy}k / 128k</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                  style={{ width: `${agentEnergy}%` }}
                />
              </div>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              className={`px-3 py-2 rounded-xl border font-mono text-xs flex items-center gap-2 cursor-pointer transition-all ${
                soundOn
                  ? 'bg-cyan-950/80 text-cyan-300 border-cyan-700/80 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                  : 'bg-slate-900/80 text-slate-500 border-slate-800'
              }`}
              title={soundOn ? 'Mute Interface Sounds' : 'Enable Futuristic UI Sounds'}
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>{soundOn ? 'SFX ON' : 'MUTED'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. TACTICAL QUEST / MISSION NAVIGATION TABS */}
      <nav className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0d1527]/90 border border-slate-800/90 shadow-md backdrop-blur-xl overflow-x-auto font-mono text-xs">
        {[
          { id: 'missions', label: '1. DEPLOYED MISSIONS (PROJECTS)', icon: Swords },
          { id: 'techtree', label: '2. NEURAL TECH TREE (SKILLS)', icon: Target },
          { id: 'arena', label: '3. AGENT ARENA (TEST RUNNER)', icon: Zap },
          { id: 'dossier', label: '4. OPERATOR DOSSIER (ABOUT)', icon: Shield },
          { id: 'comms', label: '5. COMMS GATEWAY (CONTACT)', icon: Send },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                playClickSound();
                setActiveTab(tab.id);
              }}
              onMouseEnter={playHoverSound}
              className={`px-4 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-[1.01]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon size={14} className={isActive ? 'text-cyan-300' : 'text-slate-500'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* 3. DYNAMIC CONTENT SCREENS */}
      <main>
        <AnimatePresence mode="wait">
          
          {/* SCREEN 1: DEPLOYED MISSIONS (PROJECTS & AGENT SELECT) */}
          {activeTab === 'missions' && (
            <motion.div
              key="missions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Mission Selector Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {agents.map((agent, index) => {
                  const isSelected = selectedAgentIndex === index;
                  return (
                    <div
                      key={agent.id}
                      onClick={() => {
                        playClickSound();
                        setSelectedAgentIndex(index);
                      }}
                      onMouseEnter={playHoverSound}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 relative overflow-hidden backdrop-blur-md ${
                        isSelected
                          ? 'bg-[#0f1d38] border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.25)] ring-1 ring-cyan-400/50'
                          : 'bg-[#0c1424]/90 hover:bg-[#0f1d38]/70 border-slate-800 hover:border-slate-700 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="font-bold text-cyan-400 uppercase tracking-wider">{agent.rank}</span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-950/70 text-emerald-300 font-bold border border-emerald-800/70">
                          {agent.status}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold font-mono text-white">{agent.title}</h3>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{agent.classType}</p>
                      </div>

                      {/* Power Level Stat Bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-slate-400">Power Rating</span>
                          <span className="font-bold text-cyan-300">{agent.powerLevel} / 100</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                            style={{ width: `${agent.powerLevel}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Mission Tactical Briefing Card */}
              {agents[selectedAgentIndex] && (
                <div className="p-6 sm:p-8 rounded-3xl bg-[#0d1527]/95 border border-slate-800/90 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl space-y-6 relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
                    <div>
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                        TACTICAL BRIEFING // {agents[selectedAgentIndex].codeName}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-1">
                        {agents[selectedAgentIndex].title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs">
                      <div className="text-right">
                        <div className="text-slate-400 text-[10px]">EXECUTION SPEED</div>
                        <div className="text-emerald-400 font-bold">{agents[selectedAgentIndex].latency}</div>
                      </div>
                      <a
                        href={agents[selectedAgentIndex].github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={playClickSound}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                      >
                        <FaGithub size={15} />
                        <span>Inspect Checkpoint Code</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>

                  <p className="text-slate-300 text-base leading-relaxed">
                    {agents[selectedAgentIndex].summary}
                  </p>

                  {/* Mission Perks / Capabilities */}
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                      Unlocked Capabilities & Safeguards
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                      {agents[selectedAgentIndex].perks.map((perk, i) => (
                        <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2 text-slate-200">
                          <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Arsenal */}
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2 font-semibold">
                      Deployed Tech Arsenal
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {agents[selectedAgentIndex].tech.map((t, idx) => (
                        <span key={idx} className="px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-800/60 font-mono text-xs text-cyan-300 font-semibold shadow-xs">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* SCREEN 2: NEURAL TECH TREE (SKILLS) */}
          {activeTab === 'techtree' && (
            <motion.div
              key="techtree"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-3xl bg-[#0d1527]/90 border border-slate-800/90 space-y-2 shadow-md backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    RPG Skill Matrix // 100% Convergence
                  </span>
                  <span className="text-xs font-mono text-slate-400">Click any node to toggle activation</span>
                </div>
                <h2 className="text-2xl font-bold font-mono text-white">Neural Tech Talent Tree</h2>
                <p className="text-sm text-slate-300 font-sans">
                  Interactive talent tree representing Vikram's calibrated engineering proficiencies across agent orchestration, vector storage, and distributed inference.
                </p>
              </div>

              {/* Interactive Talent Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {talentTree.map((talent) => {
                  const isUnlocked = unlockedSkills[talent.id];
                  return (
                    <div
                      key={talent.id}
                      onClick={() => toggleSkill(talent.id)}
                      onMouseEnter={playHoverSound}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 relative backdrop-blur-md ${
                        isUnlocked
                          ? 'bg-[#0f1d38] border-cyan-500/80 shadow-[0_0_20px_rgba(6,182,212,0.2)] ring-1 ring-cyan-500/30 text-slate-100'
                          : 'bg-[#080d19]/80 border-slate-800/80 opacity-50 text-slate-400 hover:opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-cyan-400 font-bold uppercase">{talent.branch}</span>
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          isUnlocked ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700/80' : 'bg-slate-900 text-slate-500'
                        }`}>
                          {isUnlocked ? talent.level : 'LOCKED'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isUnlocked ? (
                          <Unlock size={18} className="text-cyan-400 shrink-0" />
                        ) : (
                          <Lock size={18} className="text-slate-500 shrink-0" />
                        )}
                        <h4 className="font-bold font-mono text-white text-sm">{talent.name}</h4>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {talent.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SCREEN 3: AGENT ARENA (PROMPT TEST RUNNER) */}
          {activeTab === 'arena' && (
            <motion.div
              key="arena"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-3xl bg-[#0d1527]/90 border border-slate-800/90 shadow-md backdrop-blur-xl space-y-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                  Simulation Arena // Live Testing
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">Interactive Prompt Combat Arena</h2>
                <p className="text-sm text-slate-300 font-sans">
                  Dispatch prompts directly to Vikram's simulated LangGraph and MCP architectures and observe real-time execution telemetry.
                </p>
              </div>

              {/* Arena Console */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0d1527]/95 border border-slate-800/90 shadow-md backdrop-blur-xl space-y-5">
                <div className="space-y-2 font-mono text-xs">
                  <label className="block text-slate-400 uppercase font-bold text-[11px]">
                    DISPATCH PROMPT TASK TO ACTIVE AGENT:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={arenaInput}
                      onChange={(e) => setArenaInput(e.target.value)}
                      className="flex-1 bg-[#070b14] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-cyan-400 font-mono transition-colors"
                      placeholder="Enter agent task..."
                    />
                    <button
                      onClick={runArenaBattle}
                      disabled={isBattling}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-mono font-black text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-2"
                    >
                      <Play size={14} className={isBattling ? 'animate-spin' : ''} />
                      <span>{isBattling ? 'EXECUTING...' : 'DISPATCH AGENT'}</span>
                    </button>
                  </div>
                </div>

                {/* Simulated Combat / Reasoning Logs */}
                <div className="p-4 rounded-2xl bg-[#03060f] text-emerald-400 font-mono text-xs space-y-2 border border-slate-800/90 shadow-inner">
                  <div className="text-slate-500 text-[10px] pb-1 border-b border-slate-800 flex justify-between">
                    <span>TERMINAL_OUTPUT // AGENT_TELEMETRY</span>
                    <span className="text-cyan-400">LATENCY: 38ms</span>
                  </div>
                  {battleLogs.map((log) => (
                    <div 
                      key={log.id} 
                      className={`leading-relaxed ${
                        log.type === 'success' ? 'text-emerald-300 font-bold' : log.type === 'action' ? 'text-cyan-300' : 'text-slate-300'
                      }`}
                    >
                      {log.text}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 4: OPERATOR DOSSIER (ABOUT) */}
          {activeTab === 'dossier' && (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl bg-[#0d1527]/95 border border-slate-800/90 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl space-y-6">
                <div className="border-b border-slate-800 pb-5">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                    OPERATOR FILE // DOSSIER 01
                  </span>
                  <h2 className="text-3xl font-extrabold font-mono text-white mt-1">
                    Vikram Nandimandalam
                  </h2>
                  <p className="text-sm font-mono text-cyan-300 mt-1 font-semibold">
                    AI Pipeline Architect & Distributed Backend Engineer
                  </p>
                </div>

                <p className="text-slate-300 text-base leading-relaxed">
                  Passionate AI Engineer specialized in bridging advanced research in generative AI with high-reliability backend systems. With strong computer science foundations, I architect autonomous systems with deterministic state graphs, secure model context protocol tool execution, and persistent vector memory.
                </p>

                {/* Training Origin / University Checkpoint */}
                <div className="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-800/60 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shrink-0 mt-0.5 shadow-md shadow-cyan-500/20">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyan-300 uppercase font-bold tracking-wider">
                      ACADEMIC TRAINING CHECKPOINT (2022 - 2026)
                    </span>
                    <h4 className="text-base font-bold font-mono text-white mt-0.5">
                      B.Tech in Computer Science and Engineering
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Aditya College of Engineering and Technology • Core focus in Data Structures & Algorithms, Distributed Systems, and Deep Learning.
                    </p>
                  </div>
                </div>

                {/* Tactical Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400 text-[10px] uppercase">Specialization</div>
                    <div className="font-bold text-cyan-300 text-sm mt-0.5">LangGraph & RAG</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400 text-[10px] uppercase">Serving Framework</div>
                    <div className="font-bold text-cyan-300 text-sm mt-0.5">FastAPI + Docker</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="text-slate-400 text-[10px] uppercase">Current Objective</div>
                    <div className="font-bold text-emerald-400 text-sm mt-0.5">Open For AI Roles</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 5: COMMS GATEWAY (CONTACT) */}
          {activeTab === 'comms' && (
            <motion.div
              key="comms"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl bg-[#0d1527]/95 border border-slate-800/90 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl space-y-6 max-w-2xl mx-auto">
                <div className="text-center space-y-2">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    COMMS PROTOCOL // INITIATE HANDSHAKE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                    Establish Direct Link
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 font-sans">
                    Available for full-time AI engineering positions, contract development, and technical consulting.
                  </p>
                </div>

                {/* Quick Action Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <button
                    onClick={copyEmail}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 text-slate-200 font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-cyan-400" />}
                    <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                  </button>

                  <a
                    href="https://github.com/vikram0678"
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickSound}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-600 text-slate-200 font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <FaGithub size={15} className="text-white" />
                    <span>GitHub Profile</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/nandimandalam-vikram/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClickSound}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#0077b5] text-slate-200 font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <FaLinkedin size={15} className="text-[#0a66c2]" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                {/* Direct Comms Form */}
                <form onSubmit={handleContactSubmit} className="space-y-4 font-mono text-xs pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 uppercase font-bold text-[10px] mb-1">
                        SENDER_NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                        className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-cyan-400 font-mono transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 uppercase font-bold text-[10px] mb-1">
                        SENDER_EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={contactData.email}
                        onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                        className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-cyan-400 font-mono transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 uppercase font-bold text-[10px] mb-1">
                      QUEST_PAYLOAD (MESSAGE)
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      className="w-full bg-[#070b14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-cyan-400 font-mono resize-none transition-colors"
                      placeholder="Describe your engineering role, project, or challenge..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-white bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(6,182,212,0.35)] disabled:opacity-50"
                  >
                    {contactStatus === 'sending' ? (
                      <span>TRANSMITTING COMMS...</span>
                    ) : contactStatus === 'sent' ? (
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 size={16} className="text-emerald-400" /> TRANSMITTED [200 OK]
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <Send size={15} /> DISPATCH COMMS TRANSMISSION
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default ThemeGamifiedAI;
