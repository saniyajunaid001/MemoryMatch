import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Infinity, ShieldAlert, Zap, Calendar } from 'lucide-react';
import { GameMode } from '../types';

interface GameModesProps {
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
}

export const GameModes: React.FC<GameModesProps> = ({ onSelectMode, onBack }) => {
  const modes = [
    { id: 'classic', name: 'Classic Mode', icon: <GridIcon />, color: 'bg-natural-accent', desc: 'The original memory match experience.' },
    { id: 'timed', name: 'Timed Challenge', icon: <Clock className="w-8 h-8" />, color: 'bg-[#FF DAC1]', desc: 'Beat the clock! 60 seconds to win.' },
    { id: 'relax', name: 'Relax Mode', icon: <Infinity className="w-8 h-8" />, color: 'bg-[#B5EAD7]', desc: 'No timer. No pressure. Just match.' },
    { id: 'kids', name: 'Kids Mode', icon: <ShieldAlert className="w-8 h-8 rotate-180" />, color: 'bg-[#C7CEEA]', desc: 'Larger cards & longer memo phase.' },
    { id: 'speed', name: 'Speed Match', icon: <Zap className="w-8 h-8" />, color: 'bg-[#FF DAC1]', desc: 'Ultra fast pace for pros.' },
    { id: 'daily', name: 'Daily Challenge', icon: <Calendar className="w-8 h-8" />, color: 'bg-[#A3B0F0]', desc: 'Special daily board and rewards.' },
  ];

  return (
    <div className="min-h-screen w-full bg-natural-bg p-6 flex flex-col items-center">
      <header className="w-full flex items-center gap-4 mb-12">
        <button 
          onClick={onBack}
          className="p-3 bg-white rounded-2xl shadow-sm border border-natural-border"
        >
          <ArrowLeft className="w-6 h-6 text-natural-heading" />
        </button>
        <h2 className="text-2xl font-heading font-black text-natural-heading">Select Mode</h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {modes.map((mode, i) => (
          <motion.button
            key={mode.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelectMode(mode.id as GameMode)}
            className="glass group p-6 rounded-[32px] flex items-center gap-6 text-left hover:scale-[1.02] active:scale-95 transition-all border-natural-border"
          >
            <div className={`w-16 h-16 ${mode.color} rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 group-hover:rotate-6 transition-transform`}>
              {mode.icon}
            </div>
            <div>
              <h3 className="text-xl font-heading font-black text-natural-heading tracking-tight">{mode.name}</h3>
              <p className="text-natural-label text-sm font-medium leading-tight">{mode.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const GridIcon = () => (
    <div className="grid grid-cols-2 gap-1 p-3">
        <div className="w-3 h-3 bg-white opacity-40 rounded" />
        <div className="w-3 h-3 bg-white rounded" />
        <div className="w-3 h-3 bg-white rounded" />
        <div className="w-3 h-3 bg-white opacity-40 rounded" />
    </div>
);
