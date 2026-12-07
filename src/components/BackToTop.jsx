import React, { useState, useEffect } from 'react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed z-30 right-5 bottom-20 w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] flex items-center justify-center text-base shadow-[var(--shadow)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all cursor-pointer animate-in fade-in duration-200"
    >
      &uarr;
    </button>
  );
};

export default BackToTop;

