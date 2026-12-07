import React from 'react';

export const VigilFloodVerticalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0 || activeSimStage === 1;
  const isPart2Sim = activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg
      viewBox="0 0 600 1062"
      className="w-full h-auto select-none font-sans"
      role="img"
      aria-label="VIGIL-FLOOD Vertical Process Flow Architecture"
    >
      <defs>
        <marker id="vf-v-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="20" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="19">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="20" y1="386" x2="580" y2="386" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="20" y1="786" x2="580" y2="786" strokeDasharray="5 5" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      <text x="22" y="56" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        1. MULTI-SOURCE INGESTION PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 148 96 L 208 96" markerEnd="url(#vf-v-arrow)" />
        <path d="M 300 120 L 300 136" markerEnd="url(#vf-v-arrow)" />
        <path d="M 154 192 L 233 192" markerEnd="url(#vf-v-arrow)" />
        <path d="M 300 244 L 300 278" markerEnd="url(#vf-v-arrow)" />
        <path d="M 362 192 L 432 192 L 432 324 L 346 324" markerEnd="url(#vf-v-arrow)" />
      </g>

      <g className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11.5">
        <text x="288" y="258" textAnchor="end">Normal</text>
        <text x="288" y="272" textAnchor="end">Range</text>
        <text x="444" y="252" textAnchor="start">Critical Rain</text>
        <text x="444" y="267" textAnchor="start" className="font-bold">(&gt;40mm/h)</text>
      </g>

      <g onClick={() => onSelectNode('user')} className={nodeClass('user', isPart1Sim)}>
        <rect x="80" y="66" width="64" height="62" rx="10" fill="transparent" />
        <circle cx="100" cy="84" r="6" className="fill-slate-900 dark:fill-slate-100" />
        <path d="M 89 104 C 89 95, 111 95, 111 104 Z" className="fill-slate-900 dark:fill-slate-100" />
        <rect x="108" y="99" width="22" height="10" rx="2.5" className="fill-slate-900 dark:fill-slate-100" />
        <circle cx="114" cy="104" r="1.5" className="fill-white dark:fill-slate-900" />
        <circle cx="120" cy="104" r="1.5" className="fill-white dark:fill-slate-900" />
        <line x1="124" y1="99" x2="124" y2="90" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="2" />
        <path d="M 116 87 A 10 10 0 0 1 132 87" fill="none" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 119 90 A 6 6 0 0 1 129 90" fill="none" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="1.8" strokeLinecap="round" />
        <text x="111" y="122" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold" fontSize="11.5">User/Sensor</text>
      </g>

      <g onClick={() => onSelectNode('imd')} className={nodeClass('imd', isPart1Sim)}>
        <rect x="214" y="72" width="172" height="48" rx="24" fill="#fef08a" stroke={selectedNode === 'imd' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'imd' ? 2.5 : 1.5} />
        <text x="300" y="93" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">IMD Doppler</text>
        <text x="300" y="109" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">&amp; GPM Sat</text>
      </g>

      <g onClick={() => onSelectNode('iot')} className={nodeClass('iot', isPart1Sim)}>
        <rect x="58" y="156" width="96" height="72" rx="10" fill="#e2e8f0" stroke={selectedNode === 'iot' ? '#6366f1' : '#475569'} strokeWidth={selectedNode === 'iot' ? 2.5 : 1.5} />
        <text x="106" y="179" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">IoT</text>
        <text x="106" y="195" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">River &amp; Soil</text>
        <text x="106" y="211" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Moisture</text>
      </g>

      <g onClick={() => onSelectNode('filter')} className={nodeClass('filter', isPart1Sim)}>
        <polygon points="300,140 362,192 300,244 238,192" fill="#86efac" stroke={selectedNode === 'filter' ? '#6366f1' : '#166534'} strokeWidth={selectedNode === 'filter' ? 2.5 : 1.6} />
        <text x="300" y="182" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Threshold</text>
        <text x="300" y="197" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">&amp; Surge</text>
        <text x="300" y="212" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Filter</text>
      </g>

      <g onClick={() => onSelectNode('matrix')} className={nodeClass('matrix', isPart1Sim)}>
        <circle cx="300" cy="324" r="42" fill="#fb923c" stroke={selectedNode === 'matrix' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'matrix' ? 2.5 : 1.6} />
        <text x="300" y="314" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Dynamic</text>
        <text x="300" y="329" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Feature</text>
        <text x="300" y="344" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Matrix</text>
      </g>

      <path d="M 300 366 L 300 421" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#vf-v-arrow)" />

      <text x="22" y="408" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        2. AI PREDICTION &amp; EXPLAINABILITY PART
      </text>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7">
        <path d="M 300 500 L 300 524" markerEnd="url(#vf-v-arrow)" />
        <path d="M 300 622 L 300 822" markerEnd="url(#vf-v-arrow)" />
        <path d="M 300 660 L 250 660" />
        <path d="M 250 660 L 250 750" />
        <path d="M 250 660 L 218 660" markerEnd="url(#vf-v-arrow)" />
        <path d="M 250 705 L 218 705" markerEnd="url(#vf-v-arrow)" />
        <path d="M 250 750 L 218 750" markerEnd="url(#vf-v-arrow)" />
        <path d="M 300 668 L 350 668" />
        <path d="M 350 668 L 350 732" />
        <path d="M 350 668 L 380 668" markerEnd="url(#vf-v-arrow)" />
        <path d="M 350 732 L 380 732" markerEnd="url(#vf-v-arrow)" />
      </g>

      <circle cx="300" cy="660" r="3.5" className="fill-slate-700 dark:fill-slate-300" />
      <circle cx="300" cy="668" r="3.5" className="fill-slate-700 dark:fill-slate-300" />

      <g onClick={() => onSelectNode('fastapi')} className={nodeClass('fastapi', isPart2Sim)}>
        <path d="M 256 440 A 44 12 0 0 1 344 440 L 344 494 A 44 12 0 0 1 256 494 Z" fill="#f9a8d4" stroke={selectedNode === 'fastapi' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'fastapi' ? 2.5 : 1.5} />
        <ellipse cx="300" cy="440" rx="44" ry="12" fill="#fbcfe8" stroke={selectedNode === 'fastapi' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'fastapi' ? 2.5 : 1.5} />
        <text x="300" y="469" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">FastAPI</text>
        <text x="300" y="485" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Hub</text>
      </g>

      <g onClick={() => onSelectNode('ai_engine')} className={nodeClass('ai_engine', isPart2Sim)}>
        <rect x="182" y="528" width="236" height="94" rx="18" fill="#67e8f9" stroke={selectedNode === 'ai_engine' ? '#6366f1' : '#0e7490'} strokeWidth={selectedNode === 'ai_engine' ? 2.5 : 1.6} />
        <text x="300" y="553" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="13">Dual-Hazard AI Engine:</text>
        <text x="300" y="574" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">XGBoost + LightGBM +</text>
        <text x="300" y="594" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">TreeSHAP XAI</text>
      </g>

      <g onClick={() => onSelectNode('historical')} className={nodeClass('historical', isPart2Sim)}>
        <rect x="34" y="642" width="180" height="36" rx="10" fill="#fef08a" stroke={selectedNode === 'historical' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'historical' ? 2.5 : 1.5} />
        <text x="124" y="664" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Historical Disaster Datasets</text>
      </g>

      <g onClick={() => onSelectNode('atlas')} className={nodeClass('atlas', isPart2Sim)}>
        <rect x="34" y="687" width="180" height="36" rx="10" fill="#fef08a" stroke={selectedNode === 'atlas' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'atlas' ? 2.5 : 1.5} />
        <text x="124" y="709" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">ISRO Landslide Atlas</text>
      </g>

      <g onClick={() => onSelectNode('isro_dem')} className={nodeClass('isro_dem', isPart2Sim)}>
        <rect x="34" y="732" width="180" height="36" rx="10" fill="#fef08a" stroke={selectedNode === 'isro_dem' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'isro_dem' ? 2.5 : 1.5} />
        <text x="124" y="754" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">ISRO DEM</text>
      </g>

      <g onClick={() => onSelectNode('dem_30m')} className={nodeClass('dem_30m', isPart2Sim)}>
        <rect x="384" y="646" width="182" height="44" rx="12" fill="#bae6fd" stroke={selectedNode === 'dem_30m' ? '#6366f1' : '#0369a1'} strokeWidth={selectedNode === 'dem_30m' ? 2.5 : 1.5} />
        <text x="475" y="665" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">30m DEM</text>
        <text x="475" y="680" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Topography</text>
      </g>

      <g onClick={() => onSelectNode('villages')} className={nodeClass('villages', isPart2Sim)}>
        <rect x="384" y="702" width="182" height="60" rx="14" fill="#bbf7d0" stroke={selectedNode === 'villages' ? '#6366f1' : '#15803d'} strokeWidth={selectedNode === 'villages' ? 2.5 : 1.5} />
        <text x="475" y="727" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">26 Pilot Mountain</text>
        <text x="475" y="744" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Villages</text>
      </g>

      <text x="22" y="808" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13">
        3. DECISION SUPPORT &amp; WARNING DISSEMINATION PART
      </text>

      <path d="M 300 906 L 300 936" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" markerEnd="url(#vf-v-arrow)" />

      <g onClick={() => onSelectNode('dossier')} className={nodeClass('dossier', isPart3Sim)}>
        <rect x="206" y="826" width="188" height="80" rx="14" fill="#eab308" stroke={selectedNode === 'dossier' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'dossier' ? 2.5 : 1.6} />
        <text x="300" y="854" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Interactive 2D/3D</text>
        <text x="300" y="872" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12.5">Tactical Dossier</text>
      </g>

      <g onClick={() => onSelectNode('cap')} className={nodeClass('cap', isPart3Sim)}>
        <rect x="200" y="970" width="200" height="78" rx="14" fill="#fdba74" stroke={selectedNode === 'cap' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'cap' ? 2.5 : 1.6} />
        <circle cx="300" cy="958" r="19" fill="#fb923c" stroke={selectedNode === 'cap' ? '#6366f1' : '#9a3412'} strokeWidth="1.6" />
        <polygon points="300,946 289,966 311,966" fill="#0f172a" />
        <text x="300" y="964" textAnchor="middle" fill="#fb923c" fontWeight="900" fontSize="12">!</text>
        <text x="300" y="998" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">CAP-SACHET</text>
        <text x="300" y="1016" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">&amp; Cell Broadcast</text>
        <text x="300" y="1033" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">SMS Dispatched</text>
      </g>
    </svg>
  );
};

export const VigilFloodHorizontalSvg = ({ selectedNode, onSelectNode, activeSimStage }) => {
  const isPart1Sim = activeSimStage === 0 || activeSimStage === 1;
  const isPart2Sim = activeSimStage === 2 || activeSimStage === 3;
  const isPart3Sim = activeSimStage === 4;

  const nodeClass = (id, simGroup) => {
    const active = selectedNode === id || simGroup;
    return `cursor-pointer transition-all duration-200 ${active ? 'opacity-100 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.55)]' : 'hover:opacity-90'}`;
  };

  return (
    <svg viewBox="0 0 980 430" className="w-full h-auto select-none font-sans" role="img" aria-label="VIGIL-FLOOD Horizontal Process Flow Architecture">
      <defs>
        <marker id="vf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" className="fill-slate-700 dark:fill-slate-300" />
        </marker>
      </defs>

      <text x="18" y="28" className="fill-[#1e40af] dark:fill-sky-400 font-display font-extrabold tracking-tight" fontSize="21">
        PROCESS FLOW ARCHITECTURE
      </text>

      <line x1="362" y1="45" x2="362" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />
      <line x1="712" y1="45" x2="712" y2="412" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1.2" />

      <g textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-display font-bold" fontSize="13.5">
        <text x="178" y="60">1. MULTI-SOURCE</text>
        <text x="178" y="77">INGESTION PART</text>
        <text x="538" y="60">2. AI PREDICTION &amp;</text>
        <text x="538" y="77">EXPLAINABILITY PART</text>
        <text x="845" y="60">3. DECISION SUPPORT &amp;</text>
        <text x="845" y="77">WARNING DISSEMINATION</text>
        <text x="845" y="94">PART</text>
      </g>

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 68 128 L 97 128" markerEnd="url(#vf-arrow)" />
        <path d="M 164 152 L 164 176" markerEnd="url(#vf-arrow)" />
        <path d="M 90 236 L 107 236" markerEnd="url(#vf-arrow)" />
        <path d="M 218 236 L 258 236" markerEnd="url(#vf-arrow)" />
        <path d="M 164 292 L 164 322 L 300 322 L 300 280" markerEnd="url(#vf-arrow)" />
      </g>

      <g textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-semibold" fontSize="11.5">
        <text x="237" y="214">Normal</text>
        <text x="237" y="228">Range</text>
        <text x="230" y="340">Critical Rain</text>
        <text x="230" y="355" className="font-bold">(&gt;40mm/h)</text>
      </g>

      <path d="M 339 236 L 368 236 L 368 148 L 391 148" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd="url(#vf-arrow)" />

      <g fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6">
        <path d="M 464 148 L 489 148" markerEnd="url(#vf-arrow)" />
        <path d="M 580 206 L 580 245" />
        <path d="M 580 245 L 525 245" markerEnd="url(#vf-arrow)" />
        <path d="M 580 245 L 542 245 L 542 348" markerEnd="url(#vf-arrow)" />
        <path d="M 580 245 L 656 245 L 656 269" markerEnd="url(#vf-arrow)" />
      </g>

      <path d="M 672 148 L 704 148 L 704 236 L 733 236" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd="url(#vf-arrow)" />
      <path d="M 832 230 L 845 230 L 845 170 L 872 170" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd="url(#vf-arrow)" />

      <g onClick={() => onSelectNode('user')} className={nodeClass('user', isPart1Sim)}>
        <rect x="14" y="98" width="54" height="66" rx="10" fill="transparent" />
        <circle cx="32" cy="116" r="6" className="fill-slate-900 dark:fill-slate-100" />
        <path d="M 21 136 C 21 127, 43 127, 43 136 Z" className="fill-slate-900 dark:fill-slate-100" />
        <rect x="40" y="131" width="22" height="10" rx="2.5" className="fill-slate-900 dark:fill-slate-100" />
        <circle cx="46" cy="136" r="1.5" className="fill-white dark:fill-slate-900" />
        <circle cx="52" cy="136" r="1.5" className="fill-white dark:fill-slate-900" />
        <line x1="56" y1="131" x2="56" y2="122" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="2" />
        <path d="M 48 119 A 10 10 0 0 1 64 119" fill="none" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 51 122 A 6 6 0 0 1 61 122" fill="none" className="stroke-slate-900 dark:stroke-slate-100" strokeWidth="1.8" strokeLinecap="round" />
        <text x="41" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold" fontSize="11">User/Sensor</text>
      </g>

      <g onClick={() => onSelectNode('imd')} className={nodeClass('imd', isPart1Sim)}>
        <rect x="101" y="104" width="126" height="48" rx="24" fill="#fef08a" stroke={selectedNode === 'imd' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'imd' ? 2.5 : 1.5} />
        <text x="164" y="125" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">IMD Doppler</text>
        <text x="164" y="140" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">&amp; GPM Sat</text>
      </g>

      <g onClick={() => onSelectNode('iot')} className={nodeClass('iot', isPart1Sim)}>
        <rect x="16" y="200" width="74" height="72" rx="8" fill="#e2e8f0" stroke={selectedNode === 'iot' ? '#6366f1' : '#475569'} strokeWidth={selectedNode === 'iot' ? 2.5 : 1.5} />
        <text x="53" y="224" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">IoT</text>
        <text x="53" y="239" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">River &amp; Soil</text>
        <text x="53" y="254" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Moisture</text>
      </g>

      <g onClick={() => onSelectNode('filter')} className={nodeClass('filter', isPart1Sim)}>
        <polygon points="164,180 218,236 164,292 110,236" fill="#86efac" stroke={selectedNode === 'filter' ? '#6366f1' : '#166534'} strokeWidth={selectedNode === 'filter' ? 2.5 : 1.6} />
        <text x="164" y="226" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Threshold</text>
        <text x="164" y="241" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">&amp; Surge</text>
        <text x="164" y="256" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Filter</text>
      </g>

      <g onClick={() => onSelectNode('matrix')} className={nodeClass('matrix', isPart1Sim)}>
        <circle cx="300" cy="236" r="39" fill="#fb923c" stroke={selectedNode === 'matrix' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'matrix' ? 2.5 : 1.6} />
        <text x="300" y="226" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Dynamic</text>
        <text x="300" y="241" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Feature</text>
        <text x="300" y="256" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Matrix</text>
      </g>

      <g onClick={() => onSelectNode('fastapi')} className={nodeClass('fastapi', isPart2Sim)}>
        <path d="M 395 117 A 34 11 0 0 1 463 117 L 463 179 A 34 11 0 0 1 395 179 Z" fill="#f9a8d4" stroke={selectedNode === 'fastapi' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'fastapi' ? 2.5 : 1.5} />
        <ellipse cx="429" cy="117" rx="34" ry="11" fill="#fbcfe8" stroke={selectedNode === 'fastapi' ? '#6366f1' : '#9d174d'} strokeWidth={selectedNode === 'fastapi' ? 2.5 : 1.5} />
        <text x="429" y="148" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">FastAPI</text>
        <text x="429" y="164" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Hub</text>
      </g>

      <g onClick={() => onSelectNode('ai_engine')} className={nodeClass('ai_engine', isPart2Sim)}>
        <rect x="493" y="96" width="179" height="110" rx="18" fill="#67e8f9" stroke={selectedNode === 'ai_engine' ? '#6366f1' : '#0e7490'} strokeWidth={selectedNode === 'ai_engine' ? 2.5 : 1.6} />
        <text x="582" y="121" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Dual-Hazard AI</text>
        <text x="582" y="138" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="12.5">Engine:</text>
        <text x="582" y="156" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">XGBoost +</text>
        <text x="582" y="172" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">LightGBM +</text>
        <text x="582" y="188" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">TreeSHAP XAI</text>
      </g>

      <g onClick={() => onSelectNode('historical')} className={nodeClass('historical', isPart2Sim)}>
        <rect x="385" y="220" width="135" height="50" rx="12" fill="#fef08a" stroke={selectedNode === 'historical' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'historical' ? 2.5 : 1.5} />
        <text x="452" y="241" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Historical</text>
        <text x="452" y="257" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Disaster Datasets</text>
      </g>

      <g onClick={() => onSelectNode('atlas')} className={nodeClass('atlas', isPart2Sim)}>
        <rect x="385" y="286" width="135" height="50" rx="12" fill="#fef08a" stroke={selectedNode === 'atlas' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'atlas' ? 2.5 : 1.5} />
        <text x="452" y="307" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">ISRO</text>
        <text x="452" y="323" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Landslide Atlas</text>
      </g>

      <g onClick={() => onSelectNode('isro_dem')} className={nodeClass('isro_dem', isPart2Sim)}>
        <rect x="385" y="352" width="88" height="50" rx="12" fill="#fef08a" stroke={selectedNode === 'isro_dem' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'isro_dem' ? 2.5 : 1.5} />
        <text x="429" y="373" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">ISRO</text>
        <text x="429" y="389" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">DEM</text>
      </g>

      <g onClick={() => onSelectNode('dem_30m')} className={nodeClass('dem_30m', isPart2Sim)}>
        <rect x="485" y="352" width="115" height="50" rx="12" fill="#bae6fd" stroke={selectedNode === 'dem_30m' ? '#6366f1' : '#0369a1'} strokeWidth={selectedNode === 'dem_30m' ? 2.5 : 1.5} />
        <text x="542" y="373" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">30m DEM</text>
        <text x="542" y="389" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Topography</text>
      </g>

      <g onClick={() => onSelectNode('villages')} className={nodeClass('villages', isPart2Sim)}>
        <rect x="609" y="273" width="94" height="78" rx="18" fill="#bbf7d0" stroke={selectedNode === 'villages' ? '#6366f1' : '#15803d'} strokeWidth={selectedNode === 'villages' ? 2.5 : 1.5} />
        <text x="656" y="299" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">26 Pilot</text>
        <text x="656" y="316" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Mountain</text>
        <text x="656" y="333" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Villages</text>
      </g>

      <g onClick={() => onSelectNode('dossier')} className={nodeClass('dossier', isPart3Sim)}>
        <rect x="737" y="184" width="95" height="104" rx="14" fill="#eab308" stroke={selectedNode === 'dossier' ? '#6366f1' : '#854d0e'} strokeWidth={selectedNode === 'dossier' ? 2.5 : 1.6} />
        <text x="784" y="214" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Interactive</text>
        <text x="784" y="232" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">2D/3D</text>
        <text x="784" y="250" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Tactical</text>
        <text x="784" y="268" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="12">Dossier</text>
      </g>

      <g onClick={() => onSelectNode('cap')} className={nodeClass('cap', isPart3Sim)}>
        <rect x="853" y="196" width="112" height="108" rx="14" fill="#fdba74" stroke={selectedNode === 'cap' ? '#6366f1' : '#9a3412'} strokeWidth={selectedNode === 'cap' ? 2.5 : 1.6} />
        <circle cx="909" cy="170" r="21" fill="#fb923c" stroke={selectedNode === 'cap' ? '#6366f1' : '#9a3412'} strokeWidth="1.6" />
        <polygon points="909,157 897,178 921,178" fill="#0f172a" />
        <text x="909" y="176" textAnchor="middle" fill="#fb923c" fontWeight="900" fontSize="13">!</text>
        <text x="909" y="220" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="11.5">CAP-SACHET</text>
        <text x="909" y="236" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">&amp;</text>
        <text x="909" y="252" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Cell Broadcast</text>
        <text x="909" y="268" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">SMS</text>
        <text x="909" y="284" textAnchor="middle" fill="#0f172a" fontWeight="700" fontSize="11.5">Dispatched</text>
      </g>
    </svg>
  );
};
