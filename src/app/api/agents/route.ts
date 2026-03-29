import { NextRequest, NextResponse } from 'next/server';

const demoAgents = [
  {
    id: 'agent-0',
    name: 'FVG Retest',
    strategyType: 'FVG_RETEST',
    initialCapital: 25000,
    currentCapital: 25000,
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
    allocationPercentage: 25,
  },
  {
    id: 'agent-1',
    name: 'ORB Breakout',
    strategyType: 'ORB_BREAKOUT',
    initialCapital: 25000,
    currentCapital: 25000,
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
    allocationPercentage: 25,
  },
  {
    id: 'agent-2',
    name: 'VWAP Reversion',
    strategyType: 'VWAP_REVERSION',
    initialCapital: 25000,
    currentCapital: 25000,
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
    allocationPercentage: 25,
  },
  {
    id: 'agent-3',
    name: 'Momentum Scalper',
    strategyType: 'MOMENTUM_SCALPER',
    initialCapital: 25000,
    currentCapital: 25000,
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
    allocationPercentage: 25,
  },
];

export async function GET() {
  return NextResponse.json(demoAgents);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json(body, { status: 201 });
}
