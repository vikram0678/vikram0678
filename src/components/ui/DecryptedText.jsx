import React, { useEffect, useState, useRef } from 'react';

/**
 * DecryptedText component adapted from React Bits (davidhdev)
 * Cybernetic text decryption effect that scrambles glyphs and settles into target text.
 * Built with full screen-reader accessibility and prefers-reduced-motion support.
 */
const CHARS = 'ABCDEF0123456789_<>[]{}/*~#';

const DecryptedText = ({
  text,
  speed = 40,
  maxIterations = 15,
  className = '',
  parentClassName = '',
  useOriginalCharsOnly = false,
  animateOn = 'view',
  ...props
}) => {
  const [displayText, setDisplayText] = useState(text);
  const containerRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    // Respect user's reduced-motion preference
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text);
      return;
    }

    let interval;
    let iteration = 0;

    const startScramble = () => {
      iteration = 0;

      interval = setInterval(() => {
        setDisplayText(() =>
          text
            .split('')
            .map((letter, index) => {
              if (letter === ' ') return ' ';
              if (index < iteration) {
                return text[index];
              }
              const pool = useOriginalCharsOnly ? text : CHARS;
              return pool[Math.floor(Math.random() * pool.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / (maxIterations / text.length);
      }, speed);
    };

    if (animateOn === 'view') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimatedRef.current) {
              hasAnimatedRef.current = true;
              startScramble();
            }
          });
        },
        { threshold: 0.1 }
      );

      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      return () => {
        if (interval) clearInterval(interval);
        observer.disconnect();
      };
    } else {
      startScramble();
      return () => {
        if (interval) clearInterval(interval);
      };
    }
  }, [text, speed, maxIterations, useOriginalCharsOnly, animateOn]);

  return (
    <span ref={containerRef} className={`inline-block relative ${parentClassName}`} {...props}>
      {/* Screen reader gets the un-scrambled text immediately for WCAG AA compliance */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={className}>
        {displayText}
      </span>
    </span>
  );
};

export default DecryptedText;
