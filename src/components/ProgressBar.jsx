import React, { useState, useEffect } from 'react';

/**
 * ProgressBar component with animated width expansion and active shimmer effect.
 */
export function ProgressBar({
  value = 0,
  max = 100,
  color = 'var(--accent)',
  height = '8px',
  showLabel = false,
  label = '',
  className = '',
  style = {}
}) {
  const [filledWidth, setFilledWidth] = useState(0);

  const safeVal = Number(value) || 0;
  const safeMax = Number(max) || 100;
  const percentage = Math.min(Math.max((safeVal / safeMax) * 100, 0), 100);
  const safeColor = color || 'var(--accent)';

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilledWidth(percentage);
    }, 50);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={`animated-progress-container ${className}`} style={{ width: '100%', ...style }}>
      {(showLabel || label) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--text-muted)' }}>
          <span>{label}</span>
          <span style={{ color: 'var(--text-main)' }}>{Math.round(percentage)}%</span>
        </div>
      )}
      <div style={{
        width: '100%',
        height: typeof height === 'number' ? `${height}px` : height,
        backgroundColor: 'var(--border-light)',
        borderRadius: '9999px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div
          className="animated-progress-fill"
          style={{
            width: `${filledWidth}%`,
            height: '100%',
            backgroundColor: safeColor,
            background: safeColor.startsWith('var') ? safeColor : `linear-gradient(90deg, ${safeColor} 0%, var(--accent) 100%)`,
            borderRadius: '9999px',
            transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
            position: 'relative',
            overflow: 'hidden'
          }}
        />
      </div>
    </div>
  );
}
