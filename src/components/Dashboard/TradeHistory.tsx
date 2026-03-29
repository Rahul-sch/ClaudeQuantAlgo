'use client';

import { Trade } from '@/types/trading';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TradeHistoryProps {
  trades: Trade[];
}

export default function TradeHistory({ trades }: TradeHistoryProps) {
  const closedTrades = trades.filter(t => t.status === 'CLOSED').slice(-10);

  return (
    <div className="card-dark rounded-lg p-6 border border-gray-800">
      <div className="mb-6">
        <h3 className="text-lg font-bold">Recent Trades</h3>
        <p className="text-sm text-gray-400">Last 10 closed trades</p>
      </div>

      {closedTrades.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No trades yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Agent</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Direction</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Entry</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Exit</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">Size</th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">P&L</th>
              </tr>
            </thead>
            <tbody>
              {closedTrades.map((trade) => (
                <tr key={trade.id} className="border-b border-gray-800 hover:bg-gray-900/50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium">{trade.agentId}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${trade.direction === 'LONG' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                      {trade.direction}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-sm">${trade.entryPrice.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">${trade.exitPrice?.toFixed(2) || '—'}</td>
                  <td className="py-3 px-4 text-right font-mono text-sm">{trade.size}</td>
                  <td className={`py-3 px-4 text-right font-mono font-bold ${(trade.pnl ?? 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {(trade.pnl ?? 0) >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      ${(trade.pnl ?? 0).toFixed(2)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
