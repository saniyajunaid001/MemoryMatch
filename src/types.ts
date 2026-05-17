export type CategoryId = 'animals' | 'treats' | 'kawaii' | 'vehicles' | 'nature' | 'fantasy' | 'space' | 'gamer';
export type GameMode = 'classic' | 'timed' | 'relax' | 'kids' | 'speed' | 'daily';

export interface Theme {
  id: CategoryId;
  name: string;
  icon: string;
  icons: string[];
  gradient: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  total: number;
}

export interface UserStats {
  coins: number;
  level: number;
  xp: number;
  gamesPlayed: number;
  bestTime: number; // in seconds
  winStreak: number;
  unlockedThemes: CategoryId[];
}

export interface GameState {
  gridSize: number;
  cards: CardData[];
  flippedIndices: number[];
  matchedIndices: number[];
  moves: number;
  startTime: number | null;
  currentTime: number;
  isMemoPhase: boolean;
  isGameOver: boolean;
  result: 'win' | 'lose' | null;
}

export interface CardData {
  id: string;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}
