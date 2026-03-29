import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QuantArena — Autonomous AI Trading Arena',
  description: 'Deploy autonomous trading agents that compete, adapt, and allocate capital in real-time. The future of quantitative finance.',
  keywords: 'quantitative trading, AI agents, algorithmic trading, arena',
  authors: [{ name: 'QuantArena' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-gray-100`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
