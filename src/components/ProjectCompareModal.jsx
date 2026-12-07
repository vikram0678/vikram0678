import React, { useEffect } from 'react';

const ProjectCompareModal = ({ selectedProjects, isOpen, onClose, onClear }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || selectedProjects.length !== 2) return null;

  const [p1, p2] = selectedProjects;

  const rows = [
    { label: 'Project', v1: p1.title, v2: p2.title, highlight: true },
    { label: 'Role / Focus', v1: p1.subheading, v2: p2.subheading },
    { label: 'Summary', v1: p1.description, v2: p2.description },
    { label: 'Technologies', v1: p1.tags.join(', '), v2: p2.tags.join(', ') },
    { label: 'Key Guarantee', v1: p1.caseStudy?.lead || 'High-throughput async execution', v2: p2.caseStudy?.lead || 'Fault-tolerant ingestion' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="compareTitle"
        className="relative w-full max-w-3xl bg-[var(--bg)] border border-[var(--line)] rounded-2xl shadow-2xl p-6 sm:p-8 z-10 space-y-6 max-h-[88vh] overflow-y-auto animate-in zoom-in-95 duration-150"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-bold">
              PROJECT COMPARISON
            </span>
            <h2 id="compareTitle" className="font-display font-bold text-2xl text-[var(--text)] tracking-tight mt-1">
              Compare selected work
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] flex items-center justify-center text-lg hover:border-[var(--accent)] cursor-pointer"
            aria-label="Close comparison modal"
          >
            &times;
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[var(--muted)]">
          A side-by-side architectural and functional breakdown of the selected systems.
        </p>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[500px] text-xs">
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-[var(--line)]">
                  <td className="py-3.5 pr-4 font-mono uppercase text-[11px] text-[var(--subtle)] w-32 align-top">
                    {row.label}
                  </td>
                  <td className={`py-3.5 pr-4 w-1/2 align-top leading-relaxed ${row.highlight ? 'font-display font-bold text-base text-[var(--accent)]' : 'text-[var(--text)]'}`}>
                    {row.v1}
                  </td>
                  <td className={`py-3.5 w-1/2 align-top leading-relaxed ${row.highlight ? 'font-display font-bold text-base text-[var(--accent-2)]' : 'text-[var(--text)]'}`}>
                    {row.v2}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-2 flex justify-between items-center text-xs font-mono">
          <button
            onClick={onClear}
            className="text-[var(--muted)] hover:text-[var(--text)] underline cursor-pointer"
          >
            Clear selection
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--line)] text-[var(--text)] font-semibold hover:border-[var(--accent)] cursor-pointer"
          >
            Close comparison
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectCompareModal;

