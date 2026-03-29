'use client';

import { ArenaSnapshot } from '@/types/trading';

interface EquityCurveProps {
  snapshots: ArenaSnapshot[];
}

export default function EquityCurve({ snapshots }: EquityCurveProps) {
  if (!snapshots.length) {
    return (
      <div className="card-dark rounded-lg p-6 border border-gray-800 h-80 flex items-center justify-center">
        <p className="text-gray-500">Waiting for data...</p>
      </div>
    );
  }

  const equityCurve = snapshots[snapshots.length - 1].equityCurve || [];
  const minEquity = Math.min(...equityCurve);
  const maxEquity = Math.max(...equityCurve);
  const range = maxEquity - minEquity || 1;

  // Create SVG path
  const width = 600;
  const height = 300;
  const padding = 40;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;

  const points = equityCurve.map((equity, idx) => {
    const x = padding + (idx / (equityCurve.length - 1 || 1)) * plotWidth;
    const y = height - padding - ((equity - minEquity) / range) * plotHeight;
    return `${x},${y}`;
  });

  const pathData = `M${points.join(' L')}`;

  return (
    <div className="card-dark rounded-lg p-6 border border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg font-bold">Equity Curve</h3>
        <p className="text-sm text-gray-400">Arena performance over time</p>
      </div>

      <div className="overflow-x-auto">
        <svg width={width} height={height} className="min-w-full">
          {/* Grid */}
          <defs>
            <linearGradient id="equityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => (
            <line
              key={idx}
              x1={padding}
              y1={padding + (1 - pct) * plotHeight}
              x2={width - padding}
              y2={padding + (1 - pct) * plotHeight}
              stroke="rgb(55, 65, 81)"
              strokeDasharray="4"
              strokeWidth="1"
            />
          ))}

          {/* Y-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const equity = minEquity + pct * range;
            return (
              <text
                key={idx}
                x={padding - 10}
                y={padding + (1 - pct) * plotHeight + 4}
                textAnchor="end"
                fontSize="12"
                fill="rgb(107, 114, 128)"
              >
                ${equity.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </text>
            );
          })}

          {/* Path fill */}
          {points.length > 0 && (
            <path d={`${pathData} L${points[points.length - 1].split(',')[0]},${height - padding} L${padding},${height - padding} Z`}
              fill="url(#equityGradient)" />
          )}

          {/* Path line */}
          <path d={pathData} stroke="#6366f1" strokeWidth="2" fill="none" />

          {/* Current point */}
          {points.length > 0 && (
            <circle
              cx={points[points.length - 1].split(',')[0]}
              cy={points[points.length - 1].split(',')[1]}
              r="4"
              fill="#6366f1"
            />
          )}
        </svg>
      </div>
    </div>
  );
}
