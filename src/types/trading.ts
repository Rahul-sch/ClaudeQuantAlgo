// Trading domain types

export type StrategyType = 'FVG_RETEST' | 'ORB_BREAKOUT' | 'VWAP_REVERSION' | 'MOMENTUM_SCALPER';

export interface TradeBar {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Trade {
  id: string;
  agentId: string;
  strategyType: StrategyType;
  entryPrice: number;
  entryTime: number;
  exitPrice?: number;
  exitTime?: number;
  pnl?: number;
  direction: 'LONG' | 'SHORT';
  size: number;
  status: 'OPEN' | 'CLOSED';
}

export interface AgentMetrics {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  totalPnL: number;
  winRate: number;
  sharpeRatio: number;
  maxDrawdown: number;
  avgWin: number;
  avgLoss: number;
  profitFactor: number;
}

export interface Agent {
  id: string;
  name: string;
  strategyType: StrategyType;
  initialCapital: number;
  currentCapital: number;
  openTrades: Trade[];
  closedTrades: Trade[];
  metrics: AgentMetrics;
  allocationPercentage: number;
  lastUpdate: number;
}

export interface ArenaSnapshot {
  timestamp: number;
  barIndex: number;
  agents: Agent[];
  totalEquity: number;
  totalPnL: number;
  sharpeRatio: number;
  maxDrawdown: number;
  equityCurve: number[];
  allocationHistory: Record<string, number>;
}

export interface ArenaState {
  agents: Agent[];
  trades: Trade[];
  snapshots: ArenaSnapshot[];
  currentBar: TradeBar;
  barIndex: number;
  isRunning: boolean;
  startTime: number;
  endTime?: number;
}

export interface DashboardMetrics {
  totalEquity: number;
  totalPnL: number;
  pnlPercentage: number;
  sharpeRatio: number;
  maxDrawdown: number;
}
