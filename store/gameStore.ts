import { create } from 'zustand';
import { GameState, Level, GameStats } from '@/types/game';
import { LEVELS } from '@/config/levels';

interface GameStore {
  currentLevel: Level | null;
  gameState: GameState;
  score: number;
  highScore: number;
  stats: GameStats;
  
  // Actions
  setGameState: (state: GameState) => void;
  selectLevel: (level: Level) => void;
  updateScore: (score: number) => void;
  unlockNextLevel: () => void;
  resetGame: () => void;
  loadStats: () => void;
  saveStats: () => void;
}

// Carica statistiche da localStorage
const loadStatsFromStorage = (): GameStats => {
  if (typeof window === 'undefined') {
    return {
      gamesPlayed: 0,
      highestLevel: 1,
      totalDistance: 0,
      bestScores: {},
    };
  }

  const saved = localStorage.getItem('gameStats');
  if (saved) {
    return JSON.parse(saved);
  }

  return {
    gamesPlayed: 0,
    highestLevel: 1,
    totalDistance: 0,
    bestScores: {},
  };
};

// Carica livelli sbloccati da localStorage
const loadUnlockedLevels = (): Level[] => {
  if (typeof window === 'undefined') {
    return LEVELS;
  }

  const saved = localStorage.getItem('unlockedLevels');
  if (saved) {
    const unlockedIds = JSON.parse(saved);
    return LEVELS.map(level => ({
      ...level,
      unlocked: unlockedIds.includes(level.id) || level.id === 1,
    }));
  }

  return LEVELS;
};

export const useGameStore = create<GameStore>((set, get) => ({
  currentLevel: null,
  gameState: 'menu',
  score: 0,
  highScore: 0,
  stats: loadStatsFromStorage(),

  setGameState: (state) => set({ gameState: state }),

  selectLevel: (level) => {
    const stats = get().stats;
    const levelHighScore = stats.bestScores[level.id] || 0;
    set({ 
      currentLevel: level, 
      gameState: 'playing',
      score: 0,
      highScore: levelHighScore,
    });
  },

  updateScore: (score) => {
    const { currentLevel, stats } = get();
    if (!currentLevel) return;

    const currentHighScore = stats.bestScores[currentLevel.id] || 0;
    const isNewHighScore = score > currentHighScore;

    if (isNewHighScore) {
      const newStats = {
        ...stats,
        bestScores: {
          ...stats.bestScores,
          [currentLevel.id]: score,
        },
      };
      set({ 
        score, 
        highScore: score,
        stats: newStats,
      });
      
      // Salva automaticamente
      if (typeof window !== 'undefined') {
        localStorage.setItem('gameStats', JSON.stringify(newStats));
      }
    } else {
      set({ score, highScore: currentHighScore });
    }
  },

  unlockNextLevel: () => {
    const { currentLevel } = get();
    if (!currentLevel) return;

    const nextLevelId = currentLevel.id + 1;
    const nextLevel = LEVELS.find(l => l.id === nextLevelId);
    
    if (nextLevel && typeof window !== 'undefined') {
      const saved = localStorage.getItem('unlockedLevels');
      const unlockedIds = saved ? JSON.parse(saved) : [1];
      
      if (!unlockedIds.includes(nextLevelId)) {
        unlockedIds.push(nextLevelId);
        localStorage.setItem('unlockedLevels', JSON.stringify(unlockedIds));
      }

      // Aggiorna stats
      const stats = get().stats;
      const newStats = {
        ...stats,
        highestLevel: Math.max(stats.highestLevel, nextLevelId),
      };
      set({ stats: newStats });
      localStorage.setItem('gameStats', JSON.stringify(newStats));
    }
  },

  resetGame: () => {
    set({ 
      score: 0,
      gameState: 'menu',
      currentLevel: null,
    });
  },

  loadStats: () => {
    const stats = loadStatsFromStorage();
    set({ stats });
  },

  saveStats: () => {
    const { stats, currentLevel } = get();
    if (typeof window === 'undefined' || !currentLevel) return;

    const updatedStats = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
    };

    set({ stats: updatedStats });
    localStorage.setItem('gameStats', JSON.stringify(updatedStats));
  },
}));

// Funzione helper per ottenere i livelli con stato di sblocco aggiornato
export const getUnlockedLevels = () => loadUnlockedLevels();


