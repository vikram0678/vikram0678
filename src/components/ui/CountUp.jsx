import React, { useState, useEffect, useRef } from 'react';

/**
 * Intelligent numeric parser:
 * Extracts start, target, prefix, suffix, and decimal precision from strings.
 */
function parseNumericValue(valueStr) {
  if (typeof valueStr !== 'string' && typeof valueStr !== 'number') return null;
  const str = String(valueStr).trim();

  // Pattern: Optional prefix (<, >, ~), float or int number, optional suffix
  const match = str.match(/^([<>=~]?\s*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const prefix = match[1] || '';
  const rawNum = match[2];
  const suffix = match[3] || '';
  const target = parseFloat(rawNum);

  if (isNaN(target)) return null;

  const hasDecimal = rawNum.includes('.');
  const decimals = hasDecimal ? rawNum.split('.')[1].length : 0;
  const padLength = (!hasDecimal && rawNum.startsWith('0') && rawNum.length > 1) ? rawNum.length : 0;

  // Smart start point for natural rolling
  let start = 0;
  if (target >= 2000 && target <= 2100) start = target - 6;
  else if (prefix.includes('<')) start = target * 2.5;

  return { target, prefix, suffix, decimals, padLength, start };
}

// Cubic bezier ease-out curve for natural deceleration
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const CountUp = ({
  value,
  duration = 1100,
  delay = 0,
  className = '',
}) => {
  const parsed = parseNumericValue(value);
  const [displayValue, setDisplayValue] = useState(() => (parsed ? parsed.prefix + (parsed.padLength ? String(Math.round(parsed.start)).padStart(parsed.padLength, '0') : parsed.start.toFixed(parsed.decimals)) + parsed.suffix : value));
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!parsed) {
      setDisplayValue(value);
      return;
    }

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTimeTimeout = setTimeout(() => {
            let startTime = null;
            const { target, prefix, suffix, decimals, padLength, start } = parsed;

            const step = (timestamp) => {
              if (!startTime) startTime = timestamp;
              const elapsed = timestamp - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easedProgress = easeOutExpo(progress);

              const current = start + (target - start) * easedProgress;
              let numStr = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
              if (padLength) numStr = numStr.padStart(padLength, '0');

              setDisplayValue(`${prefix}${numStr}${suffix}`);

              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                let finalStr = decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
                if (padLength) finalStr = finalStr.padStart(padLength, '0');
                setDisplayValue(`${prefix}${finalStr}${suffix}`);
              }
            };

            requestAnimationFrame(step);
          }, delay);

          return () => clearTimeout(startTimeTimeout);
        }
      },
      { threshold: 0.15 }
    );

    const currentEl = containerRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) observer.unobserve(currentEl);
    };
  }, [value, duration, delay, hasAnimated, parsed]);

  return (
    <span ref={containerRef} className={`tabular-nums inline-block ${className}`}>
      {displayValue}
    </span>
  );
};

export default CountUp;

