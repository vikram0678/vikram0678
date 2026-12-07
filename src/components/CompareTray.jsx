import React from 'react';

const CompareTray = ({ selectedProjects, onOpenCompare, onClear }) => {
  if (selectedProjects.length === 0) return null;

  const count = selectedProjects.length;
  const canCompare = count === 2;

  return (
    <div className="fixed z-40 left-1/2 -translate-x-1/2 bottom-5 flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow)] backdrop-blur-md animate-in slide-in-from-bottom-2 duration-150">
      <span className="font-mono text-xs text-[var(--muted)] whitespace-nowrap">
        {count} / 2 SELECTED
      </span>

      <button
        onClick={onOpenCompare}
        disabled={!canCompare}
        className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
          canCompare
            ? 'bg-[var(--accent)] text-white hover:opacity-90 shadow-sm'
            : 'bg-[var(--surface-2)] text-[var(--subtle)] cursor-not-allowed opacity-50'
        }`}
      >
        Compare projects
      </button>

      <button
        onClick={onClear}
        className="px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)] font-mono text-xs cursor-pointer"
        title="Clear selection"
      >
        Clear
      </button>
    </div>
  );
};

export default CompareTray;

