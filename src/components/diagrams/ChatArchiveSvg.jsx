import React from 'react';

export const ChatArchiveVerticalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0;
  const isPart2Sim = activeSimStage === 1 || activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg viewBox="0 0 600 916" className="w-full h-auto select-none font-sans" role="img" aria-label="ChatArchive Vertical Process Flow Architecture">
      <defs>
        <marker id="ca-v-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="20" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="19">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="20" y1="256" x2="580" y2="256" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="20" y1="628" x2="580" y2="628" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      {/* PART 1 */}
      <text x="22" y="54" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        1. NON-BLOCKING INGESTION PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 148 94 L 208 94" markerEnd="url(#ca-v-arrow)" />
        <path d="M 300 118 L 300 138" markerEnd="url(#ca-v-arrow)" />
        <path d="M 154 182 L 246 182" markerEnd="url(#ca-v-arrow)" />
        <path d="M 350 182 L 420 182" markerEnd="url(#ca-v-arrow)" />
        <path d="M 300 220 L 300 286" markerEnd="url(#ca-v-arrow)" />
      </g>

      <text x="312" y="246" textAnchor="start" className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11">Enqueue Task</text>

      <g onClick={() => onSelectNode('stream')} className={nodeClass('stream', isPart1Sim)}>
        <rect x="80" y="64" width="66" height="60" rx="10" fill="transparent" />
        <circle cx="102" cy="82" r="6" className="fill-slate-900 dark:fill-slate-100" />
        <path d="M 91 102 C 91 93, 113 93, 113 102 Z" className="fill-slate-900 dark:fill-slate-100" />
        <rect x="115" y="76" width="22" height="15" rx="4" className="fill-slate-900 dark:fill-slate-100" />
        <polygon points="118,90 114,96 123,90" className="fill-slate-900 dark:fill-slate-100" />
        <text x="112" y="118" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold" fontSize="11">Support UI</text>
      </g>

      <g onClick={() => onSelectNode('stream')} className={nodeClass('stream', isPart1Sim)}>
        <rect x="214" y="70" width="172" height="48" rx="24" fill="#fef08a" stroke={selectedNode === 'stream' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'stream' ? 2.5 : 1.5} />
        <text x="300" y="91" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Client Chat Stream</text>
        <text x="300" y="106" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">HTTP/2 &amp; WebSockets</text>
      </g>

      <g onClick={() => onSelectNode('auth')} className={nodeClass('auth', isPart1Sim)}>
        <rect x="38" y="152" width="116" height="60" rx="10" fill="#e2e8f0" stroke={selectedNode === 'auth' ? '#6366f1' : '#475569'} strokeWidth={selectedNode === 'auth' ? 2.5 : 1.5} />
        <text x="96" y="177" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">JWT Auth &amp;</text>
        <text x="96" y="194" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Rate Limit</text>
      </g>

      <g onClick={() => onSelectNode('gateway')} className={nodeClass('gateway', isPart1Sim)}>
        <path d="M 250 152 A 50 12 0 0 1 350 152 L 350 208 A 50 12 0 0 1 250 208 Z" fill="#f9a8d4" stroke={selectedNode === 'gateway' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'gateway' ? 2.5 : 1.5} />
        <ellipse cx="300" cy="152" rx="50" ry="12" fill="#fbcfe8" stroke={selectedNode === 'gateway' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'gateway' ? 2.5 : 1.5} />
        <text x="300" y="182" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">FastAPI</text>
        <text x="300" y="198" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">ASGI Gateway</text>
      </g>

      <g onClick={() => onSelectNode('ack')} className={nodeClass('ack', isPart1Sim)}>
        <rect x="426" y="156" width="144" height="52" rx="26" fill="#bbf7d0" stroke={selectedNode === 'ack' ? '#6366f1' : '#15803d'} strokeWidth={selectedNode === 'ack' ? 2.5 : 1.5} />
        <text x="498" y="179" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">HTTP 202 ACK</text>
        <text x="498" y="195" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">In &lt;18ms Latency</text>
      </g>

      {/* PART 2 */}
      <text x="22" y="278" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        2. ASYNC BROKER &amp; WORKER COMPUTE PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 342 332 L 408 332" markerEnd="url(#ca-v-arrow)" />
        <path d="M 300 374 L 300 412" markerEnd="url(#ca-v-arrow)" />
        <path d="M 300 494 L 300 518" />
        <path d="M 300 518 L 128 518 L 128 532" markerEnd="url(#ca-v-arrow)" />
        <path d="M 300 518 L 472 518 L 472 532" markerEnd="url(#ca-v-arrow)" />
        <path d="M 128 584 L 128 606 L 300 606" />
        <path d="M 472 584 L 472 606 L 300 606" />
        <path d="M 300 606 L 300 656" markerEnd="url(#ca-v-arrow)" />
      </g>

      <text x="374" y="322" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11">Retry &gt; 5</text>
      <text x="312" y="396" textAnchor="start" className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11">Prefork (Prefetch=1)</text>
      <circle cx="300" cy="606" r="3.5" className="fill-slate-700 dark:fill-slate-300" />

      <g onClick={() => onSelectNode('redis')} className={nodeClass('redis', isPart2Sim)}>
        <circle cx="300" cy="332" r="42" fill="#fb923c" stroke={selectedNode === 'redis' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'redis' ? 2.5 : 1.6} />
        <text x="300" y="322" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">Redis</text>
        <text x="300" y="337" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Task Broker</text>
        <text x="300" y="352" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10">10k/min Bus</text>
      </g>

      <g onClick={() => onSelectNode('dlq')} className={nodeClass('dlq', isPart2Sim)}>
        <rect x="412" y="308" width="154" height="48" rx="12" fill="#fdba74" stroke={selectedNode === 'dlq' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'dlq' ? 2.5 : 1.5} />
        <text x="489" y="329" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Redis DLQ &amp;</text>
        <text x="489" y="344" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Tenacity Backoff</text>
      </g>

      <g onClick={() => onSelectNode('celery')} className={nodeClass('celery', isPart2Sim)}>
        <rect x="182" y="416" width="236" height="78" rx="18" fill="#67e8f9" stroke={selectedNode === 'celery' ? '#6366f1' : '#0e7490'} strokeWidth={selectedNode === 'celery' ? 2.5 : 1.6} />
        <text x="300" y="446" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="13">Celery Distributed</text>
        <text x="300" y="464" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Worker Pool</text>
        <text x="300" y="481" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="11">Isolated OS Processes</text>
      </g>

      <g onClick={() => onSelectNode('spacy')} className={nodeClass('spacy', isPart2Sim)}>
        <rect x="42" y="536" width="172" height="48" rx="12" fill="#fef08a" stroke={selectedNode === 'spacy' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'spacy' ? 2.5 : 1.5} />
        <text x="128" y="556" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">spaCy NLP &amp; NER</text>
        <text x="128" y="572" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="11">Entity Extraction</text>
      </g>

      <g onClick={() => onSelectNode('vectors')} className={nodeClass('vectors', isPart2Sim)}>
        <rect x="386" y="536" width="172" height="48" rx="12" fill="#bae6fd" stroke={selectedNode === 'vectors' ? '#6366f1' : '#0369a1'} strokeWidth={selectedNode === 'vectors' ? 2.5 : 1.5} />
        <text x="472" y="556" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">384D Embeddings</text>
        <text x="472" y="572" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="11">SentenceTransformers</text>
      </g>

      {/* PART 3 */}
      <text x="22" y="650" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        3. BIFURCATED DUAL STORAGE &amp; SEARCH PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 244 700 L 154 700 L 154 726" markerEnd="url(#ca-v-arrow)" />
        <path d="M 356 700 L 446 700 L 446 726" markerEnd="url(#ca-v-arrow)" />
        <path d="M 154 804 L 154 828 L 300 828" />
        <path d="M 446 804 L 446 828 L 300 828" />
        <path d="M 300 828 L 300 850" markerEnd="url(#ca-v-arrow)" />
      </g>

      <g onClick={() => onSelectNode('router')} className={nodeClass('router', isPart3Sim)}>
        <polygon points="300,660 356,700 300,740 244,700" fill="#86efac" stroke={selectedNode === 'router' ? '#6366f1' : '#166534'} strokeWidth={selectedNode === 'router' ? 2.5 : 1.6} />
        <text x="300" y="695" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Dual-Write</text>
        <text x="300" y="710" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Router</text>
      </g>

      <g onClick={() => onSelectNode('postgres')} className={nodeClass('postgres', isPart3Sim)}>
        <rect x="64" y="730" width="180" height="74" rx="14" fill="#eab308" stroke={selectedNode === 'postgres' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'postgres' ? 2.5 : 1.6} />
        <text x="154" y="757" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">PostgreSQL DB</text>
        <text x="154" y="775" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Relational Audit</text>
        <text x="154" y="790" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">&amp; Exact SQL Filters</text>
      </g>

      <g onClick={() => onSelectNode('qdrant')} className={nodeClass('qdrant', isPart3Sim)}>
        <rect x="356" y="730" width="180" height="74" rx="14" fill="#fdba74" stroke={selectedNode === 'qdrant' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'qdrant' ? 2.5 : 1.6} />
        <text x="446" y="757" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Qdrant Vector DB</text>
        <text x="446" y="775" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Cosine HNSW Index</text>
        <text x="446" y="790" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">&lt;45ms Top-K Search</text>
      </g>

      <g onClick={() => onSelectNode('search')} className={nodeClass('search', isPart3Sim)}>
        <rect x="148" y="854" width="304" height="44" rx="22" fill="#bbf7d0" stroke={selectedNode === 'search' ? '#6366f1' : '#15803d'} strokeWidth={selectedNode === 'search' ? 2.5 : 1.6} />
        <text x="300" y="881" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Agent Intelligence Search (&lt;45ms)</text>
      </g>
    </svg>
  );
};

export const ChatArchiveHorizontalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0;
  const isPart2Sim = activeSimStage === 1 || activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg viewBox="0 0 980 430" className="w-full h-auto select-none font-sans" role="img" aria-label="ChatArchive Horizontal Process Flow Architecture">
      <defs>
        <marker id="ca-h-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="18" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="21">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="348" y1="45" x2="348" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="704" y1="45" x2="704" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      <g textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13.5">
        <text x="176" y="60">1. NON-BLOCKING</text>
        <text x="176" y="77">INGESTION PART</text>
        <text x="526" y="60">2. ASYNC BROKER &amp;</text>
        <text x="526" y="77">WORKER COMPUTE PART</text>
        <text x="842" y="60">3. BIFURCATED STORAGE</text>
        <text x="842" y="77">&amp; SEARCH PART</text>
      </g>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 164 132 L 164 156" markerEnd="url(#ca-h-arrow)" />
        <path d="M 94 198 L 118 198" markerEnd="url(#ca-h-arrow)" />
        <path d="M 164 236 L 164 260" markerEnd="url(#ca-h-arrow)" />
        <path d="M 208 202 L 260 202" markerEnd="url(#ca-h-arrow)" />
        <path d="M 204 300 L 368 300 L 368 188 L 380 188" markerEnd="url(#ca-h-arrow)" />
      </g>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 464 188 L 498 188" markerEnd="url(#ca-h-arrow)" />
        <path d="M 594 236 L 594 268" />
        <path d="M 594 268 L 520 268 L 520 284" markerEnd="url(#ca-h-arrow)" />
        <path d="M 594 268 L 634 268 L 634 284" markerEnd="url(#ca-h-arrow)" />
        <path d="M 424 230 L 424 316" markerEnd="url(#ca-h-arrow)" />
      </g>

      <path d="M 684 188 L 716 188 L 716 188 L 728 188" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd="url(#ca-h-arrow)" />
      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 816 140 L 840 140 L 840 162" />
        <path d="M 840 154 L 840 144 L 856 144" markerEnd="url(#ca-h-arrow)" />
        <path d="M 840 188 L 840 242 L 856 242" markerEnd="url(#ca-h-arrow)" />
        <path d="M 910 180 L 910 318 L 882 318" markerEnd="url(#ca-h-arrow)" />
        <path d="M 910 278 L 910 318 L 882 318" />
      </g>

      <g onClick={() => onSelectNode('stream')} className={nodeClass('stream', isPart1Sim)}>
        <rect x="96" y="92" width="136" height="40" rx="20" fill="#fef08a" stroke={selectedNode === 'stream' ? '#6366f1' : '#854d0e'} strokeWidth="1.5" />
        <text x="164" y="116" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Client Chat Stream</text>
      </g>

      <g onClick={() => onSelectNode('auth')} className={nodeClass('auth', isPart1Sim)}>
        <rect x="18" y="168" width="76" height="60" rx="8" fill="#e2e8f0" stroke={selectedNode === 'auth' ? '#6366f1' : '#475569'} strokeWidth="1.5" />
        <text x="56" y="194" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">JWT Auth</text>
        <text x="56" y="210" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Rate Limit</text>
      </g>

      <g onClick={() => onSelectNode('gateway')} className={nodeClass('gateway', isPart1Sim)}>
        <path d="M 122 170 A 42 10 0 0 1 206 170 L 206 226 A 42 10 0 0 1 122 226 Z" fill="#f9a8d4" stroke={selectedNode === 'gateway' ? '#6366f1' : '#9d174d'} strokeWidth="1.5" />
        <ellipse cx="164" cy="170" rx="42" ry="10" fill="#fbcfe8" stroke={selectedNode === 'gateway' ? '#6366f1' : '#9d174d'} strokeWidth="1.5" />
        <text x="164" y="199" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">FastAPI</text>
        <text x="164" y="214" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Gateway</text>
      </g>

      <g onClick={() => onSelectNode('ack')} className={nodeClass('ack', isPart1Sim)}>
        <rect x="262" y="176" width="78" height="52" rx="24" fill="#bbf7d0" stroke={selectedNode === 'ack' ? '#6366f1' : '#15803d'} strokeWidth="1.5" />
        <text x="301" y="199" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11">202 ACK</text>
        <text x="301" y="214" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10">&lt;18ms</text>
      </g>

      <g onClick={() => onSelectNode('redis')} className={nodeClass('redis', isPart2Sim)}>
        <circle cx="164" cy="300" r="39" fill="#fb923c" stroke={selectedNode === 'redis' ? '#6366f1' : '#9a3412'} strokeWidth="1.6" />
        <text x="164" y="294" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">Redis</text>
        <text x="164" y="309" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Queue Bus</text>
      </g>

      <g onClick={() => onSelectNode('dlq')} className={nodeClass('dlq', isPart2Sim)}>
        <rect x="366" y="320" width="116" height="46" rx="12" fill="#fdba74" stroke={selectedNode === 'dlq' ? '#6366f1' : '#9a3412'} strokeWidth="1.5" />
        <text x="424" y="340" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Redis DLQ &amp;</text>
        <text x="424" y="355" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Retry Backoff</text>
      </g>

      <g onClick={() => onSelectNode('celery')} className={nodeClass('celery', isPart2Sim)}>
        <rect x="502" y="138" width="182" height="98" rx="16" fill="#67e8f9" stroke={selectedNode === 'celery' ? '#6366f1' : '#0e7490'} strokeWidth="1.6" />
        <text x="593" y="170" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Celery Worker Pool</text>
        <text x="593" y="190" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Prefork Async Workers</text>
        <text x="593" y="208" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">10k Messages/min</text>
      </g>

      <g onClick={() => onSelectNode('spacy')} className={nodeClass('spacy', isPart2Sim)}>
        <rect x="462" y="288" width="114" height="46" rx="10" fill="#fef08a" stroke={selectedNode === 'spacy' ? '#6366f1' : '#854d0e'} strokeWidth="1.5" />
        <text x="519" y="308" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">spaCy NLP</text>
        <text x="519" y="323" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10">Entity Extraction</text>
      </g>

      <g onClick={() => onSelectNode('vectors')} className={nodeClass('vectors', isPart2Sim)}>
        <rect x="586" y="288" width="110" height="46" rx="10" fill="#bae6fd" stroke={selectedNode === 'vectors' ? '#6366f1' : '#0369a1'} strokeWidth="1.5" />
        <text x="641" y="308" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">384D Vectors</text>
        <text x="641" y="323" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10">Embeddings</text>
      </g>

      <g onClick={() => onSelectNode('router')} className={nodeClass('router', isPart3Sim)}>
        <polygon points="776,144 824,188 776,232 728,188" fill="#86efac" stroke={selectedNode === 'router' ? '#6366f1' : '#166534'} strokeWidth="1.6" />
        <text x="776" y="184" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Dual-Write</text>
        <text x="776" y="198" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Router</text>
      </g>

      <g onClick={() => onSelectNode('postgres')} className={nodeClass('postgres', isPart3Sim)}>
        <rect x="860" y="106" width="104" height="74" rx="12" fill="#eab308" stroke={selectedNode === 'postgres' ? '#6366f1' : '#854d0e'} strokeWidth="1.6" />
        <text x="912" y="136" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">PostgreSQL</text>
        <text x="912" y="153" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10">SQL Audit Log</text>
      </g>

      <g onClick={() => onSelectNode('qdrant')} className={nodeClass('qdrant', isPart3Sim)}>
        <rect x="860" y="204" width="104" height="74" rx="12" fill="#fdba74" stroke={selectedNode === 'qdrant' ? '#6366f1' : '#9a3412'} strokeWidth="1.6" />
        <text x="912" y="234" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">Qdrant DB</text>
        <text x="912" y="251" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10">HNSW Cosine</text>
      </g>

      <g onClick={() => onSelectNode('search')} className={nodeClass('search', isPart3Sim)}>
        <rect x="726" y="298" width="156" height="44" rx="22" fill="#bbf7d0" stroke={selectedNode === 'search' ? '#6366f1' : '#15803d'} strokeWidth="1.6" />
        <text x="804" y="324" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11">Search (&lt;45ms)</text>
      </g>
    </svg>
  );
};
