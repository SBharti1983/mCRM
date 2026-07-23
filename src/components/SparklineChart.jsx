import React from 'react';

/**
 * SparklineChart component that renders a mini animated SVG area or bar sparkline chart.
 */
export function SparklineChart({
  data = [30, 45, 35, 65, 55, 80, 95],
  color = 'var(--accent)',
  height = 28,
  width = 80,
  type = 'area', // 'area' | 'bar'
  className = '',
  style = {}
}) {
  const points = data && data.length > 0 ? data : [30, 50, 40, 70, 90];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  if (type === 'bar') {
    return (
      <div className={`sparkline-bars ${className}`} style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: `${height}px`, ...style }}>
        {points.map((val, idx) => {
          const barHeight = Math.max(((val - min) / range) * (height - 4) + 4, 4);
          const isLast = idx === points.length - 1;
          return (
            <div
              key={idx}
              style={{
                width: '4px',
                height: `${barHeight}px`,
                backgroundColor: isLast ? color : 'var(--text-subtle)',
                borderRadius: '2px',
                opacity: isLast ? 1 : 0.45,
                transition: 'height 0.4s ease, opacity 0.3s ease, background-color 0.3s ease'
              }}
            />
          );
        })}
      </div>
    );
  }

  // SVG Area Sparkline Curve
  const padding = 3;
  const usableHeight = height - padding * 2;
  const stepX = width / (points.length - 1);

  const coords = points.map((val, idx) => {
    const x = idx * stepX;
    const y = height - padding - ((val - min) / range) * usableHeight;
    return { x, y };
  });

  // Construct smooth SVG path
  const linePath = coords.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x},${pt.y}` : `${acc} L ${pt.x},${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;
  const lastPoint = coords[coords.length - 1];

  const gradientId = `sparkline-grad-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`sparkline-area-container ${className}`} style={{ display: 'inline-flex', alignItems: 'center', position: 'relative', height: `${height}px`, width: `${width}px`, ...style }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color.startsWith('var') ? '#2563EB' : color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color.startsWith('var') ? '#2563EB' : color} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Gradient Area under path */}
        <path d={areaPath} fill={`url(#${gradientId})`} />

        {/* Crisp Line Stroke */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: '200',
            strokeDashoffset: '0',
            transition: 'stroke-dashoffset 1s ease-out'
          }}
        />

        {/* Active Glow Endpoint */}
        {lastPoint && (
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="3"
            fill={color}
            style={{
              boxShadow: '0 0 8px currentColor',
              animation: 'pulseGlow 2s infinite'
            }}
          />
        )}
      </svg>
    </div>
  );
}
