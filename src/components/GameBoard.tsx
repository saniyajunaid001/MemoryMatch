import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Hash, RefreshCcw, ArrowLeft, Trophy, Clock, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Card } from './Card';
import { GameState, CardData, Theme, GameMode, UserStats } from '../types';
import { THEMES } from '../constants';

interface GameBoardProps {
  theme: Theme;
  mode: GameMode;
  level: number;
  onGameOver: (result: 'win' | 'lose', moves: number, time: number) => void;
  onExit: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ theme, mode, level, onGameOver, onExit }) => {
  const [gameState, setGameState] = useState<GameState>({
    gridSize: level <= 10 ? 4 : level <= 20 ? 5 : 6,
    cards: [],
    flippedIndices: [],
    matchedIndices: [],
    moves: 0,
    startTime: null,
    currentTime: 0,
    isMemoPhase: true,
    isGameOver: false,
    result: null
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const initGame = useCallback(() => {
    const gridSize = level <= 10 ? 4 : level <= 20 ? 5 : 6;
    const totalCards = gridSize * gridSize;
    const pairsCount = Math.floor(totalCards / 2);
    
    // Select random icons from theme
    const selectedIcons = [...theme.icons]
      .sort(() => Math.random() - 0.5)
      .slice(0, pairsCount);
    
    const cardIcons = [...selectedIcons, ...selectedIcons];
    if (totalCards % 2 !== 0) {
      cardIcons.push('✨'); // Odd card for odd grids
    }

    const shuffledCards: CardData[] = cardIcons
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: `${icon}-${index}`,
        icon,
        isFlipped: true, // Start flipped for memo phase
        isMatched: false
      }));

    setGameState({
      gridSize,
      cards: shuffledCards,
      flippedIndices: [],
      matchedIndices: [],
      moves: 0,
      startTime: null,
      currentTime: 0,
      isMemoPhase: true,
      isGameOver: false,
      result: null
    });

    // Memo phase duration
    const memoDuration = mode === 'kids' ? 5000 : 3000;
    setTimeout(() => {
      setGameState(prev => ({
        ...prev,
        isMemoPhase: false,
        cards: prev.cards.map(c => ({ ...c, isFlipped: false })),
        startTime: Date.now()
      }));
    }, memoDuration);
  }, [theme, level, mode]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (gameState.startTime && !gameState.isGameOver && !gameState.isMemoPhase) {
      timerRef.current = setInterval(() => {
        setGameState(prev => {
          const newTime = Math.floor((Date.now() - (prev.startTime || 0)) / 1000);
          
          // Time limit for timed challenge
          if (mode === 'timed' && newTime >= 60) {
             clearInterval(timerRef.current!);
             onGameOver('lose', prev.moves, newTime);
             return { ...prev, isGameOver: true, result: 'lose' };
          }
          
          return { ...prev, currentTime: newTime };
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState.startTime, gameState.isGameOver, gameState.isMemoPhase, mode, onGameOver]);

  const handleCardClick = (index: number) => {
    if (
      gameState.isMemoPhase || 
      gameState.isGameOver || 
      gameState.flippedIndices.length >= 2 || 
      gameState.matchedIndices.includes(index) ||
      gameState.flippedIndices.includes(index)
    ) return;

    const newFlipped = [...gameState.flippedIndices, index];
    const newCards = [...gameState.cards];
    newCards[index].isFlipped = true;

    setGameState(prev => ({
      ...prev,
      cards: newCards,
      flippedIndices: newFlipped
    }));

    if (newFlipped.length === 2) {
      const [idx1, idx2] = newFlipped;
      const isMatch = newCards[idx1].icon === newCards[idx2].icon;

      setTimeout(() => {
        if (isMatch) {
          const newMatched = [...gameState.matchedIndices, idx1, idx2];
          setGameState(prev => {
            const allMatched = newMatched.length >= (prev.gridSize * prev.gridSize - (prev.gridSize * prev.gridSize % 2 === 0 ? 0 : 1));
            
            if (allMatched) {
              clearInterval(timerRef.current!);
              confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#818cf8', '#c084fc', '#fb7185']
              });
              onGameOver('win', prev.moves + 1, prev.currentTime);
            }

            return {
              ...prev,
              matchedIndices: newMatched,
              flippedIndices: [],
              moves: prev.moves + 1,
              isGameOver: allMatched,
              result: allMatched ? 'win' : null
            };
          });
        } else {
          setGameState(prev => {
            const resetCards = [...prev.cards];
            resetCards[idx1].isFlipped = false;
            resetCards[idx2].isFlipped = false;
            return {
              ...prev,
              cards: resetCards,
              flippedIndices: [],
              moves: prev.moves + 1
            };
          });
        }
      }, 800);
    }
  };

  const getGridCols = () => {
    if (gameState.gridSize === 4) return 'grid-cols-4';
    if (gameState.gridSize === 5) return 'grid-cols-5';
    if (gameState.gridSize === 6) return 'grid-cols-6';
    return 'grid-cols-4';
  };

  return (
    <div className="min-h-screen w-full bg-natural-bg flex flex-col p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed top-1/4 left-10 w-4 h-4 rounded-full bg-natural-apricot blur-[1px] opacity-40 pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-8 h-8 rounded-full border-2 border-indigo-200 opacity-30 pointer-events-none"></div>
      <div className="fixed top-10 right-1/4 w-3 h-3 bg-natural-accent rotate-45 opacity-40 pointer-events-none"></div>
      
      <header className="w-full flex items-center justify-between mb-8 z-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-natural-accent rounded-3xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-natural-accent/30">M&M</div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-natural-heading">Memory & Match</h1>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-natural-muted text-natural-sage text-[10px] font-bold rounded-full uppercase tracking-wider">{mode} Mode</span>
              <span className="text-[10px] text-natural-label font-bold uppercase tracking-wider">Level {level}: {theme.name}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={initGame}
            className="w-12 h-12 flex items-center justify-center bg-white border border-natural-border rounded-2xl shadow-sm hover:translate-y-[-1px] transition-transform"
          >
            <RefreshCcw className="w-5 h-5 text-natural-label" />
          </button>
          <button 
            onClick={onExit}
            className="w-12 h-12 flex items-center justify-center bg-white border border-natural-border rounded-2xl shadow-sm text-rose-400 hover:translate-y-[-1px] transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-6xl mx-auto z-10">
        {/* Stats Sidebar */}
        <aside className="hidden lg:flex flex-col gap-4 w-48">
          <div className="p-6 bg-white/80 border border-white rounded-[32px] shadow-sm flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-natural-label font-bold mb-1">Time</span>
            <span className="text-3xl font-mono font-bold text-natural-heading">
              {Math.floor(gameState.currentTime / 60).toString().padStart(2, '0')}:{(gameState.currentTime % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="p-6 bg-white/80 border border-white rounded-[32px] shadow-sm flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-natural-label font-bold mb-1">Moves</span>
            <span className="text-3xl font-mono font-bold text-natural-heading">{gameState.moves}</span>
          </div>
          <div className="p-4 bg-natural-apricot/20 border border-natural-apricot rounded-[24px] flex flex-col items-center text-center">
            <span className="text-[10px] uppercase tracking-widest text-natural-tan font-bold mb-1">Status</span>
            <span className="text-sm font-bold text-natural-tan uppercase tracking-widest">
              {gameState.isMemoPhase ? 'Memorize' : 'Playing'}
            </span>
          </div>
        </aside>

        {/* Mobile Stats */}
        <div className="lg:hidden flex gap-4 w-full justify-center mb-4">
           <div className="px-4 py-2 bg-white/80 border border-white rounded-2xl shadow-sm flex items-center gap-2">
              <Clock className="w-3 h-3 text-natural-label" />
              <span className="text-sm font-mono font-bold text-natural-heading">{Math.floor(gameState.currentTime / 60)}:{(gameState.currentTime % 60).toString().padStart(2, '0')}</span>
           </div>
           <div className="px-4 py-2 bg-white/80 border border-white rounded-2xl shadow-sm flex items-center gap-2">
              <Hash className="w-3 h-3 text-natural-label" />
              <span className="text-sm font-mono font-bold text-natural-heading">{gameState.moves}</span>
           </div>
        </div>

        {/* Game Grid */}
        <section className={`grid ${getGridCols()} gap-3 p-6 bg-white/40 backdrop-blur-xl border-4 border-white rounded-[40px] shadow-2xl shadow-natural-heading/5 flex-1 max-w-2xl`}>
          <AnimatePresence mode="popLayout">
            {gameState.cards.map((card, idx) => (
              <Card 
                key={card.id} 
                card={card} 
                onClick={() => handleCardClick(idx)}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </section>

        {/* Right Sidebar Helpers */}
        <aside className="hidden lg:flex flex-col gap-4 w-48">
          <button onClick={initGame} className="p-4 bg-white border border-natural-border rounded-[24px] shadow-sm hover:translate-y-[-2px] transition-transform flex items-center justify-center gap-3">
            <span className="text-xl">🌀</span>
            <span className="font-bold text-sm text-natural-text">Restart</span>
          </button>
          <div className="mt-4 flex flex-col gap-2">
             <div className="text-[10px] uppercase font-bold text-natural-label text-center">Achievement</div>
             <div className="w-full aspect-square bg-natural-muted rounded-[24px] flex items-center justify-center text-3xl">🏅</div>
             <div className="text-[10px] text-center font-medium opacity-60 text-natural-text">Next: Match Master</div>
          </div>
        </aside>
      </main>

      {/* Footer Progress */}
      <footer className="w-full max-w-2xl mx-auto mt-8 bg-white/60 backdrop-blur-md rounded-full border border-white p-2 flex items-center gap-4 z-10">
        <div className="flex-1 h-3 bg-natural-border rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(gameState.matchedIndices.length / gameState.cards.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-[#B5EAD7] to-[#C7E59C] rounded-full"
          />
        </div>
        <div className="px-4 py-1 bg-natural-heading text-white text-[10px] font-bold rounded-full uppercase tracking-widest whitespace-nowrap">
          {Math.floor((gameState.matchedIndices.length / (gameState.cards.length || 1)) * 100)}% COMPLETED
        </div>
      </footer>

      {/* Result Modal */}
      <AnimatePresence>
        {gameState.isGameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass p-8 rounded-3xl max-w-sm w-full text-center space-y-6"
            >
              <div className="w-20 h-20 bg-natural-accent rounded-full flex items-center justify-center mx-auto shadow-lg shadow-natural-accent/30">
                {gameState.result === 'win' ? (
                  <Trophy className="w-10 h-10 text-white" />
                ) : (
                  <Zap className="w-10 h-10 text-white" />
                )}
              </div>
              
              <div>
                <h2 className="text-3xl font-heading font-black text-natural-heading">
                  {gameState.result === 'win' ? 'Excellent!' : 'Time\'s Up!'}
                </h2>
                <p className="text-natural-label font-medium">
                  {gameState.result === 'win' ? 'You matched them all!' : 'Keep practicing to get faster!'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-natural-bg rounded-3xl border border-natural-border">
                  <span className="block text-[10px] uppercase tracking-widest text-natural-label font-bold mb-1">Moves</span>
                  <span className="text-xl font-heading font-bold text-natural-heading">{gameState.moves}</span>
                </div>
                <div className="p-4 bg-natural-bg rounded-3xl border border-natural-border">
                  <span className="block text-[10px] uppercase tracking-widest text-natural-label font-bold mb-1">Time</span>
                  <span className="text-xl font-heading font-bold text-natural-heading">{gameState.currentTime}s</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button onClick={initGame} className="btn-primary w-full">Play Again</button>
                <button onClick={onExit} className="btn-secondary w-full">Main Menu</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
