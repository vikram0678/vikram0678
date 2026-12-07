import React from 'react';

export const PydanticVerticalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0 || activeSimStage === 1;
  const isPart2Sim = activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg viewBox="0 0 600 916" className="w-full h-auto select-none font-sans" role="img" aria-label="Pydantic-Recovery-Router Vertical Process Flow Architecture">
      <defs>
        <marker id="py-v-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="20" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="19">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="20" y1="334" x2="580" y2="334" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="20" y1="704" x2="580" y2="704" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      {/* PART 1 */}
      <text x="22" y="54" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        1. AI STREAM INGRESS &amp; TYPE GATE PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 148 92 L 208 92" markerEnd="url(#py-v-arrow)" />
        <path d="M 300 116 L 300 134" markerEnd="url(#py-v-arrow)" />
        <path d="M 300 206 L 300 228" markerEnd="url(#py-v-arrow)" />
        <path d="M 300 312 L 300 362" markerEnd="url(#py-v-arrow)" />
      </g>

      <g onClick={() => onSelectNode('llm')} className={nodeClass('llm', isPart1Sim)}>
        <rect x="80" y="64" width="66" height="58" rx="10" fill="transparent" />
        <rect x="97" y="72" width="32" height="24" rx="6" className="fill-slate-900 dark:fill-slate-100" />
        <circle cx="107" cy="84" r="2.5" className="fill-white dark:fill-slate-900" />
        <circle cx="119" cy="84" r="2.5" className="fill-white dark:fill-slate-900" />
        <text x="113" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold" fontSize="11">AI / LLM</text>
      </g>

      <g onClick={() => onSelectNode('llm')} className={nodeClass('llm', isPart1Sim)}>
        <rect x="212" y="68" width="176" height="48" rx="24" fill="#fef08a" stroke={selectedNode === 'llm' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'llm' ? 2.5 : 1.5} />
        <text x="300" y="89" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Raw LLM JSON</text>
        <text x="300" y="105" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">Probabilistic Payloads</text>
      </g>

      <g onClick={() => onSelectNode('proxy')} className={nodeClass('proxy', isPart1Sim)}>
        <path d="M 250 148 A 50 11 0 0 1 350 148 L 350 198 A 50 11 0 0 1 250 198 Z" fill="#f9a8d4" stroke={selectedNode === 'proxy' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'proxy' ? 2.5 : 1.5} />
        <ellipse cx="300" cy="148" rx="50" ry="11" fill="#fbcfe8" stroke={selectedNode === 'proxy' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'proxy' ? 2.5 : 1.5} />
        <text x="300" y="176" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">FastAPI Hub</text>
        <text x="300" y="191" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Reverse Proxy Gate</text>
      </g>

      <g onClick={() => onSelectNode('core')} className={nodeClass('core', isPart1Sim)}>
        <rect x="180" y="232" width="240" height="80" rx="18" fill="#67e8f9" stroke={selectedNode === 'core' ? '#6366f1' : '#0e7490'} strokeWidth={selectedNode === 'core' ? 2.5 : 1.6} />
        <text x="300" y="261" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="13">Pydantic v2 Compiled Core</text>
        <text x="300" y="280" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Rust AST &amp; Regex Validator</text>
        <text x="300" y="297" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="11">&lt;5ms Latency Validation</text>
      </g>

      {/* PART 2 */}
      <text x="22" y="354" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        2. VALIDATION ROUTING &amp; SELF-HEALING PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 300 470 L 300 748" markerEnd="url(#py-v-arrow)" />
        <path d="M 364 418 L 470 418 L 470 442" markerEnd="url(#py-v-arrow)" />
        <path d="M 470 530 L 470 560" markerEnd="url(#py-v-arrow)" />
        <path d="M 556 601 L 578 601 L 578 272 L 424 272" markerEnd="url(#py-v-arrow)" />
        <path d="M 236 418 L 122 418 L 122 488" markerEnd="url(#py-v-arrow)" />
      </g>

      <g className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11">
        <text x="288" y="510" textAnchor="end">Valid (0 Errors)</text>
        <text x="418" y="408" textAnchor="middle">Schema Error</text>
        <text x="176" y="408" textAnchor="middle">Retries &gt; 2</text>
        <text x="502" y="262" textAnchor="middle" className="font-bold">Healed Retry</text>
      </g>

      <g onClick={() => onSelectNode('gate')} className={nodeClass('gate', isPart2Sim)}>
        <polygon points="300,366 364,418 300,470 236,418" fill="#86efac" stroke={selectedNode === 'gate' ? '#6366f1' : '#166534'} strokeWidth={selectedNode === 'gate' ? 2.5 : 1.6} />
        <text x="300" y="413" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">Schema</text>
        <text x="300" y="429" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">Valid?</text>
      </g>

      <g onClick={() => onSelectNode('ast_diff')} className={nodeClass('ast_diff', isPart2Sim)}>
        <circle cx="470" cy="488" r="42" fill="#fb923c" stroke={selectedNode === 'ast_diff' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'ast_diff' ? 2.5 : 1.6} />
        <text x="470" y="478" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">AST Error</text>
        <text x="470" y="493" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Reflection</text>
        <text x="470" y="508" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Compiler</text>
      </g>

      <g onClick={() => onSelectNode('retry')} className={nodeClass('retry', isPart2Sim)}>
        <rect x="384" y="564" width="172" height="74" rx="14" fill="#fef08a" stroke={selectedNode === 'retry' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'retry' ? 2.5 : 1.6} />
        <text x="470" y="590" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">Self-Healing</text>
        <text x="470" y="607" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Micro-Retry Loop</text>
        <text x="470" y="623" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">T=0.0 Bounded (Max 2)</text>
      </g>

      <g onClick={() => onSelectNode('dlq')} className={nodeClass('dlq', isPart2Sim)}>
        <rect x="36" y="492" width="172" height="74" rx="14" fill="#fdba74" stroke={selectedNode === 'dlq' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'dlq' ? 2.5 : 1.6} />
        <circle cx="122" cy="482" r="16" fill="#fb923c" stroke={selectedNode === 'dlq' ? '#6366f1' : '#9a3412'} strokeWidth="1.5" />
        <polygon points="122,472 113,489 131,489" fill="#0f172a" />
        <text x="122" y="488" textAnchor="middle" fill="#fb923c" fontWeight="900" fontSize="10.5">!</text>
        <text x="122" y="518" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">Circuit Breaker</text>
        <text x="122" y="535" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">&amp; Redis DLQ</text>
        <text x="122" y="550" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10">Rate-Limit Guard</text>
      </g>

      {/* PART 3 */}
      <text x="22" y="726" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        3. CLEAN PERSISTENCE &amp; OBSERVABILITY PART
      </text>

      <path d="M 300 826 L 300 852" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#py-v-arrow)" />

      <g onClick={() => onSelectNode('postgres')} className={nodeClass('postgres', isPart3Sim)}>
        <rect x="196" y="752" width="208" height="74" rx="14" fill="#eab308" stroke={selectedNode === 'postgres' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'postgres' ? 2.5 : 1.6} />
        <text x="300" y="782" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Clean PostgreSQL Sink</text>
        <text x="300" y="801" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">100% Schema-Compliant ACID DB</text>
      </g>

      <g onClick={() => onSelectNode('verified')} className={nodeClass('verified', isPart3Sim)}>
        <rect x="136" y="856" width="328" height="42" rx="21" fill="#bbf7d0" stroke={selectedNode === 'verified' ? '#6366f1' : '#15803d'} strokeWidth={selectedNode === 'verified' ? 2.5 : 1.6} />
        <text x="300" y="882" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12">98% Error Reduction · Zero Corrupt Records</text>
      </g>
    </svg>
  );
};

export const PydanticHorizontalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0 || activeSimStage === 1;
  const isPart2Sim = activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg viewBox="0 0 980 430" className="w-full h-auto select-none font-sans" role="img" aria-label="Pydantic-Recovery-Router Horizontal Process Flow Architecture">
      <defs>
        <marker id="py-h-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="18" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="21">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="348" y1="45" x2="348" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="704" y1="45" x2="704" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      <g textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13.5">
        <text x="176" y="60">1. AI STREAM INGRESS</text>
        <text x="176" y="77">&amp; TYPE GATE PART</text>
        <text x="526" y="60">2. VALIDATION ROUTING</text>
        <text x="526" y="77">&amp; SELF-HEALING PART</text>
        <text x="842" y="60">3. CLEAN PERSISTENCE</text>
        <text x="842" y="77">&amp; OBSERVABILITY PART</text>
      </g>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 164 142 L 164 166" markerEnd="url(#py-h-arrow)" />
        <path d="M 164 236 L 164 260" markerEnd="url(#py-h-arrow)" />
        <path d="M 278 308 L 368 308 L 368 188 L 386 188" markerEnd="url(#py-h-arrow)" />
        <path d="M 508 188 L 728 188" markerEnd="url(#py-h-arrow)" />
        <path d="M 448 238 L 448 278 L 486 278" markerEnd="url(#py-h-arrow)" />
        <path d="M 570 278 L 594 278" markerEnd="url(#py-h-arrow)" />
        <path d="M 642 234 L 642 122 L 284 122 L 284 260" markerEnd="url(#py-h-arrow)" />
        <path d="M 412 222 L 412 356 L 448 356" markerEnd="url(#py-h-arrow)" />
        <path d="M 842 232 L 842 276" markerEnd="url(#py-h-arrow)" />
      </g>

      <g className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="10.5">
        <text x="616" y="178" textAnchor="middle">Valid (0 Errors)</text>
        <text x="486" y="114" textAnchor="middle" className="font-bold">Healed Retry Loop (T=0.0)</text>
        <text x="430" y="346" textAnchor="middle">Retries &gt; 2</text>
      </g>

      <g onClick={() => onSelectNode('llm')} className={nodeClass('llm', isPart1Sim)}>
        <rect x="86" y="102" width="156" height="40" rx="20" fill="#fef08a" stroke={selectedNode === 'llm' ? '#6366f1' : '#854d0e'} strokeWidth="1.5" />
        <text x="164" y="126" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Raw LLM JSON Stream</text>
      </g>

      <g onClick={() => onSelectNode('proxy')} className={nodeClass('proxy', isPart1Sim)}>
        <path d="M 114 178 A 50 10 0 0 1 214 178 L 214 226 A 50 10 0 0 1 114 226 Z" fill="#f9a8d4" stroke={selectedNode === 'proxy' ? '#6366f1' : '#9d174d'} strokeWidth="1.5" />
        <ellipse cx="164" cy="178" rx="50" ry="10" fill="#fbcfe8" stroke={selectedNode === 'proxy' ? '#6366f1' : '#9d174d'} strokeWidth="1.5" />
        <text x="164" y="206" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">FastAPI Hub</text>
        <text x="164" y="220" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10">Proxy Interceptor</text>
      </g>

      <g onClick={() => onSelectNode('core')} className={nodeClass('core', isPart1Sim)}>
        <rect x="52" y="264" width="224" height="84" rx="16" fill="#67e8f9" stroke={selectedNode === 'core' ? '#6366f1' : '#0e7490'} strokeWidth="1.6" />
        <text x="164" y="294" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Pydantic v2 Rust Core</text>
        <text x="164" y="313" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Compiled AST Validation</text>
        <text x="164" y="331" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10.5">&lt;5ms Latency Budget</text>
      </g>

      <g onClick={() => onSelectNode('gate')} className={nodeClass('gate', isPart2Sim)}>
        <polygon points="448,140 508,188 448,236 388,188" fill="#86efac" stroke={selectedNode === 'gate' ? '#6366f1' : '#166534'} strokeWidth="1.6" />
        <text x="448" y="185" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">Schema</text>
        <text x="448" y="200" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">Valid?</text>
      </g>

      <g onClick={() => onSelectNode('ast_diff')} className={nodeClass('ast_diff', isPart2Sim)}>
        <circle cx="528" cy="278" r="38" fill="#fb923c" stroke={selectedNode === 'ast_diff' ? '#6366f1' : '#9a3412'} strokeWidth="1.6" />
        <text x="528" y="272" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">AST Error</text>
        <text x="528" y="287" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Reflection</text>
      </g>

      <g onClick={() => onSelectNode('retry')} className={nodeClass('retry', isPart2Sim)}>
        <rect x="598" y="238" width="94" height="80" rx="12" fill="#fef08a" stroke={selectedNode === 'retry' ? '#6366f1' : '#854d0e'} strokeWidth="1.5" />
        <text x="645" y="268" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11">Self-Healing</text>
        <text x="645" y="284" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="10.5">Micro-Retry</text>
        <text x="645" y="299" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="10">Max 2</text>
      </g>

      <g onClick={() => onSelectNode('dlq')} className={nodeClass('dlq', isPart2Sim)}>
        <rect x="452" y="336" width="150" height="44" rx="10" fill="#fdba74" stroke={selectedNode === 'dlq' ? '#6366f1' : '#9a3412'} strokeWidth="1.5" />
        <text x="527" y="356" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">Circuit Breaker &amp; DLQ</text>
        <text x="527" y="370" textAnchor="middle" fill="#0f172a" fontWeight="600" fontSize="9.5">15% Error Rate Guard</text>
      </g>

      <g onClick={() => onSelectNode('postgres')} className={nodeClass('postgres', isPart3Sim)}>
        <rect x="732" y="144" width="220" height="88" rx="14" fill="#eab308" stroke={selectedNode === 'postgres' ? '#6366f1' : '#854d0e'} strokeWidth="1.6" />
        <text x="842" y="180" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Clean PostgreSQL Sink</text>
        <text x="842" y="200" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11">100% Validated ACID DB</text>
      </g>

      <g onClick={() => onSelectNode('verified')} className={nodeClass('verified', isPart3Sim)}>
        <rect x="724" y="280" width="236" height="44" rx="22" fill="#bbf7d0" stroke={selectedNode === 'verified' ? '#6366f1' : '#15803d'} strokeWidth="1.6" />
        <text x="842" y="306" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">98% Crash Reduction</text>
      </g>
    </svg>
  );
};
