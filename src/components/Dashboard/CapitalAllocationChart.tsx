'use client';

import { Agent } from '@/types/trading';

interface CapitalAllocationChartProps {
  agents: Agent[];
}

export default function CapitalAllocationChart({ agents }: CapitalAllocationChartProps) {
  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];

  // Sort by allocation
  const sorted = [...agents].sort((a, b) => b.allocationPercentage - a.allocationPercentage);
  const total = sorted.reduce((sum, a) => sum + a.allocationPercentage, 0);

  return (
    <div className="card-dark rounded-lg p-6 border border-gray-800 h-80">
      <div className="mb-4">
        <h3 className="text-lg font-bold">Capital Allocation</h3>
        <p className="text-sm text-gray-400">Dynamic reallocation by Sharpe ratio</p>
      </div>

      <div className="space-y-4">
        {sorted.map((agent, idx) => {
          const percentage = (agent.allocationPercentage / total) * 100;
          return (
            <div key={agent.id}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[idx % colors.length] }}
                  />
                  <span className="text-sm font-medium">{agent.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-300">{percentage.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-900 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: colors[idx % colors.length],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-700">
        <p className="text-xs text-gray-500 text-center">Reallocates based on Sharpe ratio</p>
      </div>
    </div>
  );
}
