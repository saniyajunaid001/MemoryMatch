import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock } from 'lucide-react';
import { THEMES } from '../constants';
import { CategoryId, Theme, UserStats } from '../types';

interface CategoriesProps {
  stats: UserStats;
  selectedTheme: CategoryId;
  onSelectTheme: (id: CategoryId) => void;
  onBack: () => void;
}

export const Categories: React.FC<CategoriesProps> = ({ stats, selectedTheme, onSelectTheme, onBack }) => {
  return (
    <div className="min-h-screen w-full bg-natural-bg p-6 flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-3 bg-white rounded-2xl shadow-sm hover:bg-slate-50 transition-colors border border-natural-border"
        >
          <ArrowLeft className="w-6 h-6 text-natural-heading" />
        </button>
        <h2 className="text-2xl font-heading font-black text-natural-heading">Categories</h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {THEMES.map((theme, index) => {
          const isUnlocked = stats.unlockedThemes.includes(theme.id);
          const isSelected = selectedTheme === theme.id;

          return (
            <motion.div
              key={theme.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => isUnlocked && onSelectTheme(theme.id)}
              className={`
                p-6 rounded-[32px] relative overflow-hidden cursor-pointer transition-all border-4
                bg-gradient-to-br ${theme.gradient}
                ${isSelected ? 'border-natural-accent scale-[1.02]' : 'border-white'}
                ${!isUnlocked && 'opacity-60 saturate-50'}
              `}
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <span className="text-4xl">{theme.icon}</span>
                {!isUnlocked && (
                  <div className="p-2 bg-natural-heading/40 backdrop-blur-md rounded-xl">
                    <Lock className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-heading font-black text-natural-heading">{theme.name}</h3>
                <p className="text-natural-sage font-bold text-xs uppercase tracking-wider mt-1">
                  {isUnlocked ? `${theme.icons.length / 2} pairs available` : 'Reach level ' + (index * 5 + 5) + ' to unlock'}
                </p>
              </div>

              {/* Decorative background circle */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/20 rounded-full blur-xl" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
