import { Agent, ArenaState, ArenaSnapshot, TradeBar, StrategyType } from '@/types/trading';
import { StrategyEngine, calculateAgentMetrics } from './strategy-engine';
import { generateMockBars } from './market-data';

export class Arena {
  static initializeArena(bars: TradeBar[], strategies: StrategyType[] = ['FVG_RETEST', 'ORB_BREAKOUT', 'VWAP_REVERSION', 'MOMENTUM_SCALPER']): ArenaState {
    const totalCapital = 100000;
    const capitalPerAgent = totalCapital / strategies.length;

    const agents: Agent[] = strategies.map((strategy, idx) => ({
      id: `agent-${idx}`,
      name: this.getStrategyName(strategy),
      strategyType: strategy,
      initialCapital: capitalPerAgent,
      currentCapital: capitalPerAgent,
      openTrades: [],
      closedTrades: [],
      metrics: {
        totalTrades: 0,
        winningTrades: 0,
        losingTrades: 0,
        totalPnL: 0,
        winRate: 0,
        sharpeRatio: 0,
        maxDrawdown: 0,
        avgWin: 0,
        avgLoss: 0,
        profitFactor: 0,
      },
      allocationPercentage: 100 / strategies.length,
      lastUpdate: bars[0].timestamp,
    }));

    return {
      agents,
      trades: [],
      snapshots: [],
      currentBar: bars[0],
      barIndex: 0,
      isRunning: false,
      startTime: bars[0].timestamp,
    };
  }

  static tick(state: ArenaState, bars: TradeBar[]): ArenaState {
    if (state.barIndex >= bars.length) {
      return { ...state, isRunning: false, endTime: Date.now() };
    }

    const currentBar = bars[state.barIndex];
    const updatedAgents = state.agents.map(agent => {
      let updated = { ...agent };

      // Close trades that should be closed
      updated.openTrades = updated.openTrades.filter(trade => {
        if (StrategyEngine.shouldCloseTrade(trade, currentBar)) {
          const closedTrade = StrategyEngine.closeTrade(trade, currentBar);
          updated.closedTrades = [...updated.closedTrades, closedTrade];
          updated.currentCapital += closedTrade.pnl ?? 0;
          return false;
        }
        return true;
      });

      // Generate new trade if conditions met
      const newTrade = StrategyEngine.generateTrade(updated, currentBar, state.barIndex);
      if (newTrade && updated.currentCapital >= newTrade.size * currentBar.close) {
        updated.openTrades = [...updated.openTrades, newTrade];
        updated.currentCapital -= newTrade.size * currentBar.close;
      }

      // Update metrics
      updated.metrics = calculateAgentMetrics(updated);
      updated.lastUpdate = currentBar.timestamp;

      return updated;
    });

    // Calculate reallocation based on Sharpe ratio
    const totalSharpe = updatedAgents.reduce((sum, a) => sum + a.metrics.sharpeRatio, 0);
    const reallocatedAgents = updatedAgents.map(agent => ({
      ...agent,
      allocationPercentage: totalSharpe > 0 ? (agent.metrics.sharpeRatio / totalSharpe) * 100 : 100 / updatedAgents.length,
    }));

    // Create snapshot
    const totalEquity = reallocatedAgents.reduce((sum, a) => sum + a.currentCapital, 0);
    const totalPnL = reallocatedAgents.reduce((sum, a) => sum + a.metrics.totalPnL, 0);
    const avgSharpe = reallocatedAgents.reduce((sum, a) => sum + a.metrics.sharpeRatio, 0) / reallocatedAgents.length;
    const maxDD = Math.max(...reallocatedAgents.map(a => a.metrics.maxDrawdown));

    const snapshot: ArenaSnapshot = {
      timestamp: currentBar.timestamp,
      barIndex: state.barIndex,
      agents: reallocatedAgents,
      totalEquity,
      totalPnL,
      sharpeRatio: avgSharpe,
      maxDrawdown: maxDD,
      equityCurve: state.snapshots.length > 0 ? [...state.snapshots[state.snapshots.length - 1].equityCurve, totalEquity] : [totalEquity],
      allocationHistory: Object.fromEntries(reallocatedAgents.map(a => [a.id, a.allocationPercentage])),
    };

    return {
      agents: reallocatedAgents,
      trades: [...state.trades, ...reallocatedAgents.flatMap(a => a.openTrades)],
      snapshots: [...state.snapshots, snapshot],
      currentBar,
      barIndex: state.barIndex + 1,
      isRunning: state.barIndex + 1 < bars.length,
      startTime: state.startTime,
      endTime: state.barIndex + 1 >= bars.length ? Date.now() : undefined,
    };
  }

  private static getStrategyName(type: StrategyType): string {
    const names: Record<StrategyType, string> = {
      FVG_RETEST: 'FVG Retest',
      ORB_BREAKOUT: 'ORB Breakout',
      VWAP_REVERSION: 'VWAP Reversion',
      MOMENTUM_SCALPER: 'Momentum Scalper',
    };
    return names[type];
  }
}

export function createDefaultArena(): { state: ArenaState; bars: TradeBar[] } {
  const bars = generateMockBars(200, 100);
  const state = Arena.initializeArena(bars);
  return { state, bars };
}
