import { Sparkles, Sun, Box, Terminal, Binary, Swords } from 'lucide-react';

const ThemeSwitcherBar = ({ currentTheme, setCurrentTheme }) => {
  const themes = [
    { id: 'agent-os', label: '1. Agent OS', sub: 'Linear Dark (Recommended)', icon: Terminal },
    { id: 'white-ai', label: '2. White AI Studio', sub: 'Clean Light Lab', icon: Sun },
    { id: 'synaptic-3d', label: '3. 3D Synaptic Matrix', sub: 'Spatial 3D View', icon: Box },
    { id: 'neural-codex', label: '4. Neural Codex', sub: 'Matrix Terminal', icon: Binary },
    { id: 'gamified-ai', label: '5. Dark AI Command', sub: 'Tactical HUD & Arena', icon: Swords },
  ];

  return (
    <div className="fixed top-2.5 left-1/2 -translate-x-1/2 z-50 px-2 sm:px-3 py-1.5 rounded-2xl bg-[#0d1527]/90 border border-slate-800/90 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex items-center gap-1.5 max-w-[96vw] overflow-x-auto">
      <div className="hidden sm:flex items-center gap-1 pl-1.5 pr-2.5 border-r border-slate-800 text-[10px] font-mono text-slate-400 font-bold shrink-0">
        <Sparkles size={12} className="text-cyan-400 animate-pulse" />
        <span>THEME:</span>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {themes.map((t) => {
          const Icon = t.icon;
          const isActive = currentTheme === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setCurrentTheme(t.id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                  : 'bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white border border-slate-800/60'
              }`}
            >
              <Icon size={12} className={isActive ? 'text-cyan-300' : 'text-slate-400'} />
              <div className="flex flex-col text-left">
                <span className="leading-tight text-[11px] sm:text-xs">{t.label}</span>
                <span className={`text-[9px] font-normal leading-tight hidden lg:inline ${isActive ? 'text-cyan-200' : 'text-slate-500'}`}>
                  {t.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSwitcherBar;
