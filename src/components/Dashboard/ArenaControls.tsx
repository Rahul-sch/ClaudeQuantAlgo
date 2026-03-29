'use client';

import { Play, Square, RotateCcw } from 'lucide-react';

interface ArenaControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

export default function ArenaControls({
  isRunning,
  onStart,
  onStop,
  onReset,
}: ArenaControlsProps) {
  return (
    <div className="card-dark rounded-lg p-4 border border-gray-800 mb-6 flex gap-3">
      <button
        onClick={onStart}
        disabled={isRunning}
        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
      >
        <Play className="w-4 h-4" />
        Start
      </button>

      <button
        onClick={onStop}
        disabled={!isRunning}
        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
      >
        <Square className="w-4 h-4" />
        Stop
      </button>

      <button
        onClick={onReset}
        className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg font-medium hover:bg-gray-600 transition-colors ml-auto"
      >
        <RotateCcw className="w-4 h-4" />
        Reset
      </button>
    </div>
  );
}
