import React, { useState, useEffect } from 'react';

/**
 * AnimatedNumber component that counts up from 0 to a target number/string value.
 * Handles currencies ($18.4M), percentages (94%), suffixes (M, k, Mins), and raw numbers.
 */
export function AnimatedNumber({ value, duration = 1000, className = '', style = {} }) {
  const [displayValue, setDisplayValue] = useState(() => (value !== null && value !== undefined ? String(value) : ''));

  useEffect(() => {
    if (value === null || value === undefined) {
      setDisplayValue('');
      return;
    }

    const strVal = String(value).trim();
    if (!strVal) {
      setDisplayValue('');
      return;
    }

    const match = strVal.match(/^([^\d.-]*)(-?\d+(?:\.\d+)?)(.*)$/);

    if (!match) {
      setDisplayValue(strVal);
      return;
    }

    const prefix = match[1] || '';
    const targetNum = parseFloat(match[2]);
    const suffix = match[3] || '';

    if (isNaN(targetNum)) {
      setDisplayValue(strVal);
      return;
    }

    const decimalMatch = match[2].split('.');
    const decimals = decimalMatch[1] ? decimalMatch[1].length : 0;

    let startTime = null;
    let animationFrameId = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentNum = targetNum * easedProgress;

      setDisplayValue(`${prefix}${currentNum.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [value, duration]);

  return <span className={className} style={style}>{displayValue}</span>;
}
