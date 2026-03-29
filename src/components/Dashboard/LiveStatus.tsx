'use client';

import { Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { ArenaState, DashboardMetrics } from '@/types/trading';

interface LiveStatusProps {
  isRunning: boolean;
  metrics: DashboardMetrics;
  tickCount: number;
}

export default function LiveStatus({ isRunning, metrics, tickCount }: LiveStatusProps) {
  const isProfitable = metrics.totalPnL >= 0;

  return (
    <div className="card-dark rounded-lg p-6 border border-gray-800 mb-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`} />
          <div>
            <p className="text-sm text-gray-400">Status</p>
            <p className="text-lg font-bold">{isRunning ? 'LIVE' : 'IDLE'}</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-400">Bars Processed</p>
          <p className="text-lg font-bold font-mono">{tickCount} / 200</p>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-400">Total Equity</p>
          <p className="text-lg font-bold text-indigo-400">${metrics.totalEquity.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
        </div>

        <div className={`text-right ${isProfitable ? 'text-green-400' : 'text-red-400'}`}>
          <p className="text-sm text-gray-400">P&L</p>
          <div className="flex items-center gap-2 justify-end">
            {isProfitable ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <p className="text-lg font-bold">
              ${metrics.totalPnL.toLocaleString('en-US', { maximumFractionDigits: 2 })} ({metrics.pnlPercentage.toFixed(2)}%)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
