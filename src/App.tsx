import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { GameBoard } from './components/GameBoard';
import { Categories } from './components/Categories';
import { Profile } from './components/Profile';
import { GameModes } from './components/GameModes';
import { INITIAL_USER_STATS, THEMES } from './constants';
import { UserStats, CategoryId, GameMode } from './types';
import { AnimatePresence, motion } from 'motion/react';

type Screen = 'home' | 'game' | 'categories' | 'profile' | 'game-modes' | 'leaderboard' | 'achievements' | 'rewards' | 'settings';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('mm-stats');
    return saved ? JSON.parse(saved) : INITIAL_USER_STATS;
  });
  const [selectedTheme, setSelectedTheme] = useState<CategoryId>('animals');
  const [selectedMode, setSelectedMode] = useState<GameMode>('classic');

  useEffect(() => {
    localStorage.setItem('mm-stats', JSON.stringify(stats));
  }, [stats]);

  const handleGameOver = (result: 'win' | 'lose', moves: number, time: number) => {
    if (result === 'win') {
      const xpGained = 20;
      const coinsGained = 10;
      
      setStats(prev => {
        const nextXp = prev.xp + xpGained;
        const nextLevel = Math.floor(nextXp / 100) + 1;
        
        // Unlock new themes based on level
        const newlyUnlocked: CategoryId[] = [...prev.unlockedThemes];
        THEMES.forEach((theme, index) => {
          const unlockLevel = index * 5 + 5;
          if (nextLevel >= unlockLevel && !newlyUnlocked.includes(theme.id)) {
            newlyUnlocked.push(theme.id);
          }
        });

        return {
          ...prev,
          coins: prev.coins + coinsGained,
          xp: nextXp,
          level: nextLevel,
          gamesPlayed: prev.gamesPlayed + 1,
          winStreak: prev.winStreak + 1,
          bestTime: prev.bestTime === 0 ? time : Math.min(prev.bestTime, time),
          unlockedThemes: newlyUnlocked
        };
      });
    } else {
      setStats(prev => ({
        ...prev,
        winStreak: 0,
        gamesPlayed: prev.gamesPlayed + 1
      }));
    }
  };

  const activeTheme = THEMES.find(t => t.id === selectedTheme) || THEMES[0];

  return (
    <div className="w-full h-screen relative bg-natural-bg overflow-hidden font-sans">
      {/* Decorative Background Elements */}
      <div className="fixed top-1/4 left-10 w-4 h-4 rounded-full bg-natural-apricot blur-[1px] opacity-40 pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-8 h-8 rounded-full border-2 border-indigo-200 opacity-30 pointer-events-none"></div>
      <div className="fixed top-10 right-1/4 w-3 h-3 bg-natural-accent rotate-45 opacity-40 pointer-events-none"></div>

      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="h-full">
            <Home stats={stats} onNavigate={(s) => setScreen(s as Screen)} />
          </motion.div>
        )}

        {screen === 'game-modes' && (
          <motion.div key="modes" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
            <GameModes 
              onSelectMode={(mode) => {
                setSelectedMode(mode);
                setScreen('game');
              }} 
              onBack={() => setScreen('home')} 
            />
          </motion.div>
        )}

        {screen === 'game' && (
          <motion.div key="game" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full">
            <GameBoard 
              theme={activeTheme} 
              mode={selectedMode}
              level={stats.level} 
              onGameOver={handleGameOver}
              onExit={() => setScreen('home')}
            />
          </motion.div>
        )}

        {screen === 'categories' && (
          <motion.div key="categories" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
            <Categories 
              stats={stats} 
              selectedTheme={selectedTheme} 
              onSelectTheme={setSelectedTheme} 
              onBack={() => setScreen('home')} 
            />
          </motion.div>
        )}

        {screen === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full">
            <Profile stats={stats} onBack={() => setScreen('home')} />
          </motion.div>
        )}

        {['leaderboard', 'achievements', 'rewards', 'settings'].includes(screen) && (
          <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center p-6 bg-natural-bg">
             <div className="w-24 h-24 bg-natural-muted rounded-[32px] flex items-center justify-center mb-6 shadow-sm border border-white">
                <span className="text-5xl">🚧</span>
             </div>
             <h2 className="text-3xl font-heading font-black text-natural-heading mb-2">Coming Soon</h2>
             <p className="text-natural-label font-bold uppercase tracking-widest text-xs mb-8">We're still matching the pieces for this section!</p>
             <button onClick={() => setScreen('home')} className="btn-primary">Back to Home</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
