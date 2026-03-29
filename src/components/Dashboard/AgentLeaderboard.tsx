'use client';

import { Agent } from '@/types/trading';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface AgentLeaderboardProps {
  agents: Agent[];
}

export default function AgentLeaderboard({ agents }: AgentLeaderboardProps) {
  const sorted = [...agents].sort((a, b) => b.metrics.sharpeRatio - a.metrics.sharpeRatio);

  return (
    <div className="card-dark rounded-lg p-6 border border-gray-800">
      <div className="mb-6">
        <h3 className="text-lg font-bold">Agent Leaderboard</h3>
        <p className="text-sm text-gray-400">Ranked by Sharpe ratio</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-3 px-4 text-gray-400 font-medium">#</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Agent</th>
              <th className="text-right py-3 px-4 text-gray-400 font-medium">Equity</th>
              <th className="text-right py-3 px-4 text-gray-400 font-medium">P&L</th>
              <th className="text-right py-3 px-4 text-gray-400 font-medium">Sharpe</th>
              <th className="text-right py-3 px-4 text-gray-400 font-medium">Win Rate</th>
              <th className="text-right py-3 px-4 text-gray-400 font-medium">Max DD</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((agent, idx) => (
              <tr key={agent.id} className="border-b border-gray-800 hover:bg-gray-900/50 transition-colors">
                <td className="py-3 px-4 font-bold text-indigo-400">#{idx + 1}</td>
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium">{agent.name}</p>
                    <p className="text-xs text-gray-500">{agent.strategyType}</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-right font-mono">
                  ${agent.currentCapital.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </td>
                <td className={`py-3 px-4 text-right font-mono font-bold ${agent.metrics.totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  <div className="flex items-center justify-end gap-1">
                    {agent.metrics.totalPnL >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    ${agent.metrics.totalPnL.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </div>
                </td>
                <td className="py-3 px-4 text-right font-mono text-cyan-400">
                  {agent.metrics.sharpeRatio.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right font-mono">
                  {agent.metrics.totalTrades > 0 ? (agent.metrics.winRate * 100).toFixed(1) : '0'}%
                </td>
                <td className="py-3 px-4 text-right font-mono text-orange-400">
                  {(agent.metrics.maxDrawdown * 100).toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
