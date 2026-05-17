import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Trophy, BarChart2, Award, Zap, Coins } from 'lucide-react';
import { UserStats, Achievement } from '../types';
import { ACHIEVEMENTS } from '../constants';

interface ProfileProps {
  stats: UserStats;
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ stats, onBack }) => {
  return (
    <div className="min-h-screen w-full bg-natural-bg p-6 flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-3 bg-white rounded-2xl shadow-sm border border-natural-border"
        >
          <ArrowLeft className="w-6 h-6 text-natural-heading" />
        </button>
        <h2 className="text-2xl font-heading font-black text-natural-heading">Your Profile</h2>
      </header>

      <div className="space-y-6 max-w-lg mx-auto w-full">
        {/* User Card */}
        <div className="glass p-8 rounded-[32px] flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-natural-muted border-4 border-white rounded-full flex items-center justify-center mb-4 shadow-inner">
             <User className="w-12 h-12 text-natural-sage" />
          </div>
          <h3 className="text-2xl font-heading font-black text-natural-heading">Memory Master</h3>
          <p className="text-natural-label font-bold uppercase tracking-widest text-xs mt-1">Level {stats.level} Prodigy</p>
          
          <div className="w-full bg-natural-border h-3 rounded-full mt-6 overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${(stats.xp % 100)}%` }}
               className="bg-natural-sage h-full rounded-full"
             />
          </div>
          <span className="text-[10px] uppercase tracking-widest font-black text-natural-label mt-2">
            {(stats.xp % 100)} / 100 XP to next level
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatBox icon={<Coins className="text-amber-500" />} label="Coins" value={stats.coins.toString()} />
          <StatBox icon={<Trophy className="text-natural-accent" />} label="Games" value={stats.gamesPlayed.toString()} />
          <StatBox icon={<Zap className="text-natural-tan" />} label="Streak" value={stats.winStreak.toString()} />
          <StatBox icon={<Award className="text-natural-sage" />} label="Best Time" value={stats.bestTime === 0 ? '--' : stats.bestTime + 's'} />
        </div>

        {/* Achievements Section */}
        <div className="space-y-4">
          <h4 className="text-lg font-heading font-black text-natural-heading px-2">Achievements</h4>
          <div className="space-y-3">
             {ACHIEVEMENTS.map(achievement => (
               <div key={achievement.id} className="glass p-4 rounded-[24px] flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-natural-border">
                   {achievement.icon}
                 </div>
                 <div className="flex-1">
                   <h5 className="font-heading font-black text-natural-heading text-sm">{achievement.title}</h5>
                   <p className="text-natural-label text-xs font-medium">{achievement.description}</p>
                 </div>
                 <div className={`w-3 h-3 rounded-full ${achievement.unlocked ? 'bg-natural-sage shadow-[0_0_10px_rgba(79,125,113,0.5)]' : 'bg-natural-border'}`} />
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="glass p-4 rounded-[24px] flex flex-col items-center text-center border-white">
    <div className="mb-2">{icon}</div>
    <span className="block text-[10px] font-black text-natural-label uppercase tracking-widest mb-1">{label}</span>
    <span className="text-xl font-heading font-black text-natural-heading">{value}</span>
  </div>
);
