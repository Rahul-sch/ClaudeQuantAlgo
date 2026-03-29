'use client';

import { DashboardMetrics } from '@/types/trading';
import { TrendingUp, TrendingDown, Activity, AlertCircle } from 'lucide-react';

interface MetricsGridProps {
  metrics: DashboardMetrics;
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const metricsList = [
    {
      label: 'Total Equity',
      value: `$${metrics.totalEquity.toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
      icon: Activity,
      color: 'text-indigo-400',
    },
    {
      label: 'P&L',
      value: `${metrics.totalPnL >= 0 ? '+' : ''}$${metrics.totalPnL.toLocaleString('en-US', { maximumFractionDigits: 2 })}`,
      icon: metrics.totalPnL >= 0 ? TrendingUp : TrendingDown,
      color: metrics.totalPnL >= 0 ? 'text-green-400' : 'text-red-400',
    },
    {
      label: 'Sharpe Ratio',
      value: metrics.sharpeRatio.toFixed(2),
      icon: Activity,
      color: 'text-cyan-400',
    },
    {
      label: 'Max Drawdown',
      value: `${(metrics.maxDrawdown * 100).toFixed(2)}%`,
      icon: AlertCircle,
      color: 'text-orange-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metricsList.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <div key={idx} className="card-dark rounded-lg p-4 border border-gray-800">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{metric.label}</p>
                <p className={`text-2xl font-bold font-mono ${metric.color}`}>{metric.value}</p>
              </div>
              <Icon className={`w-5 h-5 ${metric.color} opacity-50`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
