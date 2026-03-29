import { TradeBar } from '@/types/trading';

export function generateMockBars(count: number, startPrice: number = 100): TradeBar[] {
  const bars: TradeBar[] = [];
  let price = startPrice;
  const baseTime = Date.now();

  for (let i = 0; i < count; i++) {
    const timeOffset = i * 300000; // 5 min bars
    const volatility = 0.02;
    const drift = 0.0001;

    // Random walk with drift
    const dailyReturn = (Math.random() - 0.5) * volatility + drift;
    price = price * (1 + dailyReturn);

    const open = price;
    const close = price * (1 + (Math.random() - 0.5) * 0.01);
    const high = Math.max(open, close) * (1 + Math.abs(Math.random()) * 0.005);
    const low = Math.min(open, close) * (1 - Math.abs(Math.random()) * 0.005);
    const volume = Math.floor(Math.random() * 1000000 + 500000);

    bars.push({
      timestamp: baseTime + timeOffset,
      open,
      high,
      low,
      close,
      volume,
    });

    price = close;
  }

  return bars;
}

export function calculateVWAP(bars: TradeBar[], period: number = 20): number[] {
  const vwaps: number[] = [];
  for (let i = 0; i < bars.length; i++) {
    const start = Math.max(0, i - period + 1);
    const slice = bars.slice(start, i + 1);
    const typicalPrice = slice.reduce((sum, b) => sum + (b.high + b.low + b.close) / 3, 0) / slice.length;
    const sumVolume = slice.reduce((sum, b) => sum + b.volume, 0);
    const sumTPV = slice.reduce((sum, b) => sum + ((b.high + b.low + b.close) / 3) * b.volume, 0);
    const vwap = sumTPV / sumVolume;
    vwaps.push(vwap);
  }
  return vwaps;
}
