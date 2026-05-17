import React from 'react';
import { motion } from 'motion/react';
import { Play, Grid, Trophy, Award, BarChart2, Settings, User, Gift } from 'lucide-react';
import { UserStats } from '../types';

interface HomeProps {
  stats: UserStats;
  onNavigate: (screen: string) => void;
}

export const Home: React.FC<HomeProps> = ({ stats, onNavigate }) => {
  return (
    <div className="min-h-screen w-full bg-natural-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#fff5f5]/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f0f7ff]/60 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />

      {/* Hero Section */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12 z-10"
      >
        <motion.div
           animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
           transition={{ duration: 4, repeat: Infinity }}
           className="mb-4 inline-block"
        >
          <div className="w-24 h-24 bg-natural-accent rounded-3xl flex items-center justify-center shadow-xl shadow-natural-accent/30">
             <span className="text-white text-5xl font-heading font-black tracking-tighter">M&M</span>
          </div>
        </motion.div>
        <h1 className="text-4xl font-heading font-black text-natural-heading tracking-tight mb-2">Memory & Match</h1>
        <p className="text-natural-label font-bold uppercase tracking-widest text-xs">Train your brain, have some fun!</p>
      </motion.div>

      {/* Quick Stats Bar */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass px-10 py-6 rounded-[32px] flex gap-12 mb-12 z-10"
      >
        <div className="text-center">
          <span className="block text-[10px] uppercase tracking-widest text-natural-label font-black mb-1">Level</span>
          <span className="text-2xl font-heading font-black text-natural-heading">{stats.level}</span>
        </div>
        <div className="w-px h-10 bg-natural-border self-center" />
        <div className="text-center">
          <span className="block text-[10px] uppercase tracking-widest text-natural-label font-black mb-1">Coins</span>
          <span className="text-2xl font-heading font-black text-natural-tan">{stats.coins}</span>
        </div>
        <div className="w-px h-10 bg-natural-border self-center" />
        <div className="text-center">
          <span className="block text-[10px] uppercase tracking-widest text-natural-label font-black mb-1">Streak</span>
          <span className="text-2xl font-heading font-black text-natural-accent">{stats.winStreak}🔥</span>
        </div>
      </motion.div>

      {/* Main Actions */}
      <div className="w-full max-w-sm space-y-4 z-10">
        <button 
          onClick={() => onNavigate('game-modes')}
          className="btn-primary w-full flex items-center justify-center gap-3 group py-5"
        >
          <Play className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
          Play Game
        </button>

        <div className="grid grid-cols-2 gap-4">
          <MenuButton 
            onClick={() => onNavigate('categories')} 
            icon={<Grid className="w-6 h-6" />} 
            label="Categories" 
            color="bg-natural-muted text-natural-sage"
          />
          <MenuButton 
            onClick={() => onNavigate('rewards')} 
            icon={<Gift className="w-6 h-6" />} 
            label="Daily Rewards" 
            color="bg-natural-apricot/30 text-natural-tan"
          />
          <MenuButton 
            onClick={() => onNavigate('achievements')} 
            icon={<Award className="w-6 h-6" />} 
            label="Achievements" 
            color="bg-[#C7CEEA]/30 text-[#A3B0F0]"
          />
          <MenuButton 
            onClick={() => onNavigate('leaderboard')} 
            icon={<BarChart2 className="w-6 h-6" />} 
            label="Ranking" 
            color="bg-natural-muted text-natural-heading"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button 
             onClick={() => onNavigate('settings')}
             className="flex-1 glass py-4 rounded-[24px] flex items-center justify-center gap-2 hover:bg-white transition-colors border-natural-border"
          >
            <Settings className="w-5 h-5 text-natural-label" />
            <span className="font-heading font-black text-[10px] uppercase tracking-widest text-natural-label">Settings</span>
          </button>
          <button 
             onClick={() => onNavigate('profile')}
             className="flex-1 glass py-4 rounded-[24px] flex items-center justify-center gap-2 hover:bg-white transition-colors border-natural-border"
          >
            <User className="w-5 h-5 text-natural-label" />
            <span className="font-heading font-black text-[10px] uppercase tracking-widest text-natural-label">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface MenuButtonProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
}

const MenuButton: React.FC<MenuButtonProps> = ({ label, icon, onClick, color }) => (
  <button 
    onClick={onClick}
    className={`${color} p-4 rounded-2xl flex flex-col items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all text-center border border-white`}
  >
    <div className="mb-1">{icon}</div>
    <span className="text-xs font-heading font-black uppercase tracking-wider">{label}</span>
  </button>
);
