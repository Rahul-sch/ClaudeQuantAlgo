'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArenaState, DashboardMetrics, TradeBar } from '@/types/trading';
import { Arena, createDefaultArena } from '@/lib/trading/arena';
import LiveStatus from '@/components/Dashboard/LiveStatus';
import MetricsGrid from '@/components/Dashboard/MetricsGrid';
import ArenaControls from '@/components/Dashboard/ArenaControls';
import EquityCurve from '@/components/Dashboard/EquityCurve';
import CapitalAllocationChart from '@/components/Dashboard/CapitalAllocationChart';
import AgentLeaderboard from '@/components/Dashboard/AgentLeaderboard';
import TradeHistory from '@/components/Dashboard/TradeHistory';

export default function DashboardPage() {
  const [arenaState, setArenaState] = useState<ArenaState | null>(null);
  const [bars, setBars] = useState<TradeBar[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [tickCount, setTickCount] = useState(0);

  // Initialize arena on mount
  useEffect(() => {
    const { state, bars: generatedBars } = createDefaultArena();
    setArenaState(state);
    setBars(generatedBars);
  }, []);

  // Main simulation loop
  useEffect(() => {
    if (!isRunning || !arenaState || bars.length === 0) return;

    const interval = setInterval(() => {
      setArenaState(prevState => {
        if (!prevState) return prevState;

        const newState = Arena.tick(prevState, bars);
        setTickCount(newState.barIndex);

        // Stop when all bars are consumed
        if (!newState.isRunning) {
          setIsRunning(false);
        }

        return newState;
      });
    }, 500); // 500ms per tick for visual effect

    return () => clearInterval(interval);
  }, [isRunning, bars]);

  const handleStart = useCallback(() => {
    setIsRunning(true);
  }, []);

  const handleStop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const handleReset = useCallback(() => {
    const { state, bars: generatedBars } = createDefaultArena();
    setArenaState(state);
    setBars(generatedBars);
    setIsRunning(false);
    setTickCount(0);
  }, []);

  // Calculate metrics from latest snapshot
  const getMetrics = (): DashboardMetrics => {
    if (!arenaState || arenaState.snapshots.length === 0) {
      return {
        totalEquity: 100000,
        totalPnL: 0,
        pnlPercentage: 0,
        sharpeRatio: 0,
        maxDrawdown: 0,
      };
    }

    const latest = arenaState.snapshots[arenaState.snapshots.length - 1];
    return {
      totalEquity: latest.totalEquity,
      totalPnL: latest.totalPnL,
      pnlPercentage: (latest.totalPnL / 100000) * 100,
      sharpeRatio: latest.sharpeRatio,
      maxDrawdown: latest.maxDrawdown,
    };
  };

  const metrics = getMetrics();
  const currentAgents = arenaState?.agents || [];
  const currentTrades = arenaState?.trades || [];

  return (
    <main className="min-h-screen bg-gray-950 pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Trading Arena</h1>
          <p className="text-gray-400">Deploy and monitor autonomous trading agents in real-time.</p>
        </div>

        <LiveStatus isRunning={isRunning} metrics={metrics} tickCount={tickCount} />
        <MetricsGrid metrics={metrics} />
        <ArenaControls isRunning={isRunning} onStart={handleStart} onStop={handleStop} onReset={handleReset} />

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <EquityCurve snapshots={arenaState?.snapshots || []} />
          </div>
          <div>
            <CapitalAllocationChart agents={currentAgents} />
          </div>
        </div>

        <div className="mb-6">
          <AgentLeaderboard agents={currentAgents} />
        </div>

        <div>
          <TradeHistory trades={currentTrades} />
        </div>
      </div>
    </main>
  );
}
