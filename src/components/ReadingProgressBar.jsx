import React, { useState, useEffect } from 'react';

const ReadingProgressBar = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        const scrolled = (window.scrollY / docHeight) * 100;
        setScrollPercentage(Math.min(100, Math.max(0, scrolled)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${scrollPercentage}%`,
        height: '3px',
        zIndex: 1200,
        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
        boxShadow: '0 0 14px var(--accent)',
        pointerEvents: 'none',
        transition: 'width 0.1s ease-out'
      }}
    />
  );
};

export default ReadingProgressBar;

