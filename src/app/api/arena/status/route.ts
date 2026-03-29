import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'idle',
    agents: [
      {
        id: 'agent-0',
        name: 'FVG Retest',
        equity: 25000,
        pnl: 0,
        sharpeRatio: 0,
      },
      {
        id: 'agent-1',
        name: 'ORB Breakout',
        equity: 25000,
        pnl: 0,
        sharpeRatio: 0,
      },
      {
        id: 'agent-2',
        name: 'VWAP Reversion',
        equity: 25000,
        pnl: 0,
        sharpeRatio: 0,
      },
      {
        id: 'agent-3',
        name: 'Momentum Scalper',
        equity: 25000,
        pnl: 0,
        sharpeRatio: 0,
      },
    ],
    metrics: {
      totalEquity: 100000,
      totalPnL: 0,
      avgSharpe: 0,
      maxDrawdown: 0,
    },
  });
}
