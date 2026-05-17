import { CategoryId, Theme, Achievement } from './types';

export const THEMES: Theme[] = [
  {
    id: 'animals',
    name: 'Animal Friends',
    icon: '🐾',
    icons: ['🐱', '🐶', '🐼', '🐰', '🐦', '🦁', '🦊', '🐨', '🐸', '🐹', '🐯', '🐷', '🐮', '🦒', '🦓', '🐘', '🦘', '🦥'],
    gradient: 'from-orange-200 to-amber-200'
  },
  {
    id: 'treats',
    name: 'Sweet Treats',
    icon: '🍰',
    icons: ['🧁', '🍩', '🍦', '🍬', '🍭', '🍨', '🍰', '🍪', '🥞', '🥐', '🥯', '🥨', '🍰', '🥧', '🍧', '🍡', '🍮', '🍰'],
    gradient: 'from-pink-200 to-rose-200'
  },
  {
    id: 'kawaii',
    name: 'Kawaii World',
    icon: '🌸',
    icons: ['💖', '🎀', '⭐', '☁️', '🌈', '🍭', '🍓', '🍑', '🦋', '🦄', '🐳', '🍀', '🌙', '🎨', '🧁', '🍦', '🐣', '🍄'],
    gradient: 'from-purple-200 to-fuchsia-200'
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    icon: '🚗',
    icons: ['🚗', '🚲', '🚆', '✈️', '⛵', '🚀', '🚁', '🚜', '🛵', '🚌', '🏎️', '🚢', '🛸', '🛶', '🚠', '🚲', '🚚', '🚒'],
    gradient: 'from-blue-200 to-sky-200'
  },
  {
    id: 'nature',
    name: 'Nature Escape',
    icon: '🌿',
    icons: ['🌻', '🦋', '🌳', '🌈', '🍄', '🏔️', '🏖️', '🌊', '🌲', '🪴', '🍁', '🍂', '🌹', '🪷', '🌾', '🌱', '🌵', '🥥'],
    gradient: 'from-green-200 to-emerald-200'
  },
  {
    id: 'fantasy',
    name: 'Princess & Fantasy',
    icon: '👑',
    icons: ['👑', '🏰', '🧚', '🪄', '🦄', '💎', '🦢', '🎐', '🎐', '🧸', '🎈', '💍', '👗', '👜', '👡', '🎀', '🪄', '🎆'],
    gradient: 'from-indigo-200 to-violet-200'
  },
  {
    id: 'space',
    name: 'Space Adventure',
    icon: '🚀',
    icons: ['🪐', '🚀', '👨‍🚀', '⭐', '🌠', '🛸', '🛰️', '🌑', '🌞', '🛸', '☄️', '🌌', '🛸', '🔭', '🛰️', '🌑', '👽', '🛸'],
    gradient: 'from-slate-200 to-zinc-300'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_win',
    title: 'First Match',
    description: 'Complete your first memory match game.',
    icon: '🏆',
    unlocked: false,
    progress: 0,
    total: 1
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Complete a match in under 30 seconds.',
    icon: '⚡',
    unlocked: false,
    progress: 0,
    total: 1
  },
  {
    id: 'collection_100',
    title: 'Coin Collector',
    description: 'Earn 100 coins.',
    icon: '💰',
    unlocked: false,
    progress: 0,
    total: 100
  }
];

export const INITIAL_USER_STATS = {
  coins: 0,
  level: 1,
  xp: 0,
  gamesPlayed: 0,
  bestTime: 0,
  winStreak: 0,
  unlockedThemes: ['animals', 'treats'] as CategoryId[]
};
