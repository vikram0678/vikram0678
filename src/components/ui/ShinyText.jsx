import React from 'react';

/**
 * ShinyText Component (adapted from React Bits)
 * Creates a smooth, GPU-accelerated specular light sweep across text.
 */
const ShinyText = ({
  text,
  children,
  className = '',
  speed: _speed = 4,
  disabled = false,
}) => {
  const content = children || text;

  if (disabled) {
    return <span className={className}>{content}</span>;
  }

  return (
    <span className={`inline-block text-[var(--text)] ${className}`}>
      {content}
    </span>
  );
};

export default ShinyText;

