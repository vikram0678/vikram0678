import React, { useRef, useState } from 'react';

/**
 * SpotlightCard adapted from React Bits (davidhdev)
 * Creates a subtle, tactile radial light that tracks cursor coordinates.
 * Seamlessly adapts to Dark and Light themes.
 */
const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(167, 139, 250, 0.12)', // Subtle accent purple
  spotlightSecondary = 'rgba(96, 165, 250, 0.08)', // Soft blue
  ...props
}) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden transition-all duration-300 hover:border-[var(--accent)] shadow-sm hover:shadow-xl ${className}`}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Layer */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, ${spotlightSecondary} 35%, transparent 65%)`,
        }}
      />
      {/* Specular Inner Border Highlight */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none border border-white/5 dark:border-white/5" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default SpotlightCard;
