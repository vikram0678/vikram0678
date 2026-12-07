import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';

const COMMAND_ITEMS = [
  { id: 'home', icon: '⌂', label: 'Home', sub: 'Introduction and overview', target: '#home' },
  { id: 'work', icon: '◇', label: 'Selected work', sub: 'Projects and engineering case studies', target: '#work' },
  { id: 'skills', icon: '⌘', label: 'Capabilities & Skills', sub: 'Technical inventory across 7 disciplines', target: '#skills' },
  { id: 'experience', icon: '▤', label: 'Experience', sub: 'Professional experience at APSCHE', target: '#experience' },
  { id: 'about', icon: '◎', label: 'About & education', sub: 'Background, degree, and hackathons', target: '#about' },
  { id: 'contact', icon: '✦', label: 'Contact', sub: 'Start a direct conversation', target: '#contact' },
  { id: 'email', icon: '✉', label: 'Copy email address', sub: personalInfo.email, action: 'copy-email' },
];

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const openPalette = () => {
    setIsOpen(true);
    setSearchQuery('');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const closePalette = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        closePalette();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const filteredItems = COMMAND_ITEMS.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q);
  });

  const handleSelect = async (item) => {
    if (item.action === 'copy-email') {
      try {
        await navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          closePalette();
        }, 1200);
      } catch {
        window.location.href = `mailto:${personalInfo.email}`;
      }
      return;
    }

    closePalette();
    const element = document.querySelector(item.target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Trigger Pill */}
      <button
        onClick={openPalette}
        className="fixed z-40 right-5 bottom-5 flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow)] font-mono text-xs font-semibold cursor-pointer transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        aria-label="Open quick navigation command palette"
      >
        <span className="text-[var(--accent)] font-bold">⌘ K</span>
        <span className="hidden sm:inline text-[var(--muted)] font-sans font-medium text-xs">Quick menu</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 pb-6 overflow-hidden">
          {/* Backdrop */}
          <div
            onClick={closePalette}
            className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
          />

          {/* Palette Box */}
          <div className="relative w-full max-w-lg bg-[var(--bg)] border border-[var(--line)] rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--line)]">
              <span className="text-[var(--muted)] text-base">⌕</span>
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to a section or action..."
                className="flex-1 bg-transparent border-none outline-none text-[var(--text)] placeholder-[var(--subtle)] text-sm font-sans"
              />
              <kbd className="px-2 py-0.5 rounded border border-[var(--line)] text-[10px] font-mono text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            {/* Navigation Category Label */}
            <div className="px-4 pt-3 pb-1.5 text-[10px] font-mono uppercase tracking-widest text-[var(--subtle)]">
              Quick Navigation
            </div>

            {/* Item List */}
            <div className="p-2 max-h-72 overflow-y-auto space-y-1">
              {filteredItems.length === 0 ? (
                <div className="p-4 text-center text-xs text-[var(--muted)]">
                  No matching destinations found.
                </div>
              ) : (
                filteredItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-transparent hover:border-[var(--line)] hover:bg-[var(--surface-2)] text-left transition-colors cursor-pointer group"
                  >
                    <span className="w-8 h-8 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] flex items-center justify-center text-sm font-bold shrink-0">
                      {item.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                        {item.id === 'email' && copied ? '✓ Email Copied to Clipboard!' : item.label}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] truncate">
                        {item.sub}
                      </div>
                    </div>
                    <kbd className="text-[10px] font-mono text-[var(--subtle)] group-hover:text-[var(--muted)]">
                      ↵
                    </kbd>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--line)] bg-[var(--surface)] text-[10px] font-mono text-[var(--subtle)]">
              <span>Press ↵ to navigate</span>
              <span>Use ↑ ↓ to select</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommandPalette;

