import Link from 'next/link';
import { TrendingUp, Zap, Target, Gauge } from 'lucide-react';
import ScrollButton from '@/components/ScrollButton';

const strategies = [
  {
    name: 'FVG Retest',
    description: 'Fair Value Gap mean reversion strategy with institutional-grade entry signals.',
    icon: Target,
  },
  {
    name: 'ORB Breakout',
    description: 'Opening Range Breakout capturing momentum at market open with stop management.',
    icon: Zap,
  },
  {
    name: 'VWAP Reversion',
    description: 'Volume-weighted average price mean reversion with dynamic allocation.',
    icon: Gauge,
  },
  {
    name: 'Momentum Scalper',
    description: 'High-frequency scalping strategy riding price momentum with tight controls.',
    icon: TrendingUp,
  },
];

const steps = [
  {
    number: '01',
    title: 'Deploy Agents',
    description: 'Choose from 4 battle-tested strategies and allocate capital across autonomous agents.',
  },
  {
    number: '02',
    title: 'Watch Them Compete',
    description: 'Agents trade simultaneously in real-time, ranked by Sharpe ratio and performance metrics.',
  },
  {
    number: '03',
    title: 'Capital Flows to Winners',
    description: 'The meta-agent reallocates capital dynamically to top performers, compounding gains.',
  },
];

const stats = [
  { label: 'Strategies', value: '4' },
  { label: 'Execution Speed', value: '<50ms' },
  { label: 'Monitoring', value: '24/7' },
  { label: 'Minimum Capital', value: '$0' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-950 grid-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-fade-in">
            <div className="inline-block mb-6 px-4 py-2 bg-indigo-600/20 border border-indigo-600/40 rounded-full">
              <p className="text-sm font-medium text-indigo-400">The Arena is Open</p>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">AI Agents.</span>
              <br />
              <span>Competing for Alpha.</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl leading-relaxed">
              Deploy autonomous trading agents that compete, adapt, and allocate capital in real-time. 
              The future of quantitative finance is here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                href="/dashboard"
                className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-500 transition-colors hover-glow text-center"
              >
                Launch Arena
              </Link>
              <ScrollButton />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              {stats.map((stat, idx) => (
                <div key={idx} className="card-dark rounded-lg p-4">
                  <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-indigo-400">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Strategies Grid */}
      <section id="strategies" className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Battle-Tested Strategies</h2>
            <p className="text-gray-400 text-lg">Each agent employs a distinct quantitative methodology.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {strategies.map((strategy, idx) => {
              const Icon = strategy.icon;
              return (
                <div
                  key={idx}
                  className="card-dark rounded-lg p-8 hover:border-indigo-600/50 group animate-slide-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="inline-block p-3 bg-indigo-600/20 rounded-lg mb-4 group-hover:bg-indigo-600/30 transition-colors">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{strategy.name}</h3>
                  <p className="text-gray-400">{strategy.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Three simple steps to autonomous trading.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="text-6xl font-bold text-indigo-600/20 mb-4">{step.number}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>

                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 -right-4 text-gray-700">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Built for Serious Traders</h2>
          <p className="text-gray-400 text-lg mb-8">
            QuantArena combines institutional-grade trading infrastructure with cutting-edge AI agent technology.
            Start with $0, scale infinitely.
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-500 transition-colors hover-glow"
          >
            Start Trading Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          <p>&copy; 2024 QuantArena. All rights reserved. | Autonomous Trading Platform</p>
        </div>
      </footer>
    </main>
  );
}
