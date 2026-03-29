import { Agent, Trade, StrategyType, TradeBar, AgentMetrics } from '@/types/trading';

export class StrategyEngine {
  static generateTrade(agent: Agent, bar: TradeBar, barIndex: number): Trade | null {
    const randomChance = Math.random();
    
    // Each strategy has a 5% chance per bar to generate a trade
    if (randomChance > 0.05) return null;

    const tradeId = `${agent.id}-${barIndex}-${Date.now()}`;
    const direction = Math.random() > 0.5 ? 'LONG' : 'SHORT';
    const size = Math.floor(agent.currentCapital / bar.close * 0.1); // 10% of capital

    return {
      id: tradeId,
      agentId: agent.id,
      strategyType: agent.strategyType,
      entryPrice: bar.close,
      entryTime: bar.timestamp,
      direction,
      size,
      status: 'OPEN',
    };
  }

  static closeTrade(trade: Trade, bar: TradeBar): Trade {
    if (trade.status === 'CLOSED') return trade;

    const pnlPercent = trade.direction === 'LONG'
      ? (bar.close - trade.entryPrice) / trade.entryPrice
      : (trade.entryPrice - bar.close) / trade.entryPrice;

    const pnl = trade.size * trade.entryPrice * pnlPercent;

    return {
      ...trade,
      exitPrice: bar.close,
      exitTime: bar.timestamp,
      pnl,
      status: 'CLOSED',
    };
  }

  static shouldCloseTrade(trade: Trade, bar: TradeBar): boolean {
    if (trade.status === 'CLOSED') return false;
    
    // Close after 3 bars or on profit/loss threshold
    const barsSinceEntry = Math.floor((bar.timestamp - trade.entryTime) / 300000);
    if (barsSinceEntry >= 3) return true;

    const currentPnlPercent = trade.direction === 'LONG'
      ? (bar.close - trade.entryPrice) / trade.entryPrice
      : (trade.entryPrice - bar.close) / trade.entryPrice;

    // Close on 2% profit or 1% loss
    return currentPnlPercent >= 0.02 || currentPnlPercent <= -0.01;
  }
}

export function calculateAgentMetrics(agent: Agent): AgentMetrics {
  const closedTrades = agent.closedTrades;
  const totalTrades = closedTrades.length;
  const winningTrades = closedTrades.filter(t => (t.pnl ?? 0) > 0).length;
  const losingTrades = closedTrades.filter(t => (t.pnl ?? 0) < 0).length;

  const totalPnL = closedTrades.reduce((sum, t) => sum + (t.pnl ?? 0), 0);
  const winRate = totalTrades > 0 ? winningTrades / totalTrades : 0;

  const winPnLs = closedTrades.filter(t => (t.pnl ?? 0) > 0).map(t => t.pnl ?? 0);
  const lossPnLs = closedTrades.filter(t => (t.pnl ?? 0) < 0).map(t => t.pnl ?? 0);
  
  const avgWin = winPnLs.length > 0 ? winPnLs.reduce((a, b) => a + b) / winPnLs.length : 0;
  const avgLoss = lossPnLs.length > 0 ? lossPnLs.reduce((a, b) => a + b) / lossPnLs.length : 0;
  const profitFactor = avgLoss !== 0 ? Math.abs(avgWin / avgLoss) : 0;

  // Simple Sharpe estimation (daily returns std dev)
  const returns = closedTrades.map(t => (t.pnl ?? 0) / agent.initialCapital);
  const avgReturn = returns.length > 0 ? returns.reduce((a, b) => a + b) / returns.length : 0;
  const variance = returns.length > 1
    ? returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / (returns.length - 1)
    : 0;
  const stdDev = Math.sqrt(variance);
  const sharpeRatio = stdDev > 0 ? avgReturn / stdDev * Math.sqrt(252) : 0;

  // Max drawdown
  let maxDrawdown = 0;
  let peak = agent.initialCapital;
  for (const trade of closedTrades) {
    peak = Math.max(peak, agent.initialCapital + closedTrades.slice(0, closedTrades.indexOf(trade) + 1).reduce((s, t) => s + (t.pnl ?? 0), 0));
    const currentEquity = agent.initialCapital + closedTrades.slice(0, closedTrades.indexOf(trade) + 1).reduce((s, t) => s + (t.pnl ?? 0), 0);
    const dd = (peak - currentEquity) / peak;
    maxDrawdown = Math.max(maxDrawdown, dd);
  }

  return {
    totalTrades,
    winningTrades,
    losingTrades,
    totalPnL,
    winRate,
    sharpeRatio: isFinite(sharpeRatio) ? sharpeRatio : 0,
    maxDrawdown,
    avgWin,
    avgLoss,
    profitFactor: isFinite(profitFactor) ? profitFactor : 0,
  };
}
