'use client';

import { Level } from '@/types/game';
import { useGameStore } from '@/store/gameStore';

interface GameOverScreenProps {
  score: number;
  level: Level;
  onRestart: () => void;
  onMenu: () => void;
  levelCompleted?: boolean;
  distance?: number;
}

export default function GameOverScreen({ score, level, onRestart, onMenu, levelCompleted = false, distance = 0 }: GameOverScreenProps) {
  const highScore = useGameStore(state => state.highScore);
  const unlockNextLevel = useGameStore(state => state.unlockNextLevel);
  const stats = useGameStore(state => state.stats);

  const isNewHighScore = score >= highScore;
  const shouldUnlockNext = levelCompleted && level.id < 10;

  // Unlock next level if completed
  if (shouldUnlockNext) {
    unlockNextLevel();
  }

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border-2 shadow-2xl ${
        levelCompleted ? 'border-green-500' : 'border-accent'
      }`}>
        <div className="text-center">
          {/* Title - Diverso se vittoria o game over */}
          {levelCompleted ? (
            <div className="mb-4">
              <h2 className="text-5xl font-bold text-green-500 mb-2">🏁 Vittoria!</h2>
              <p className="text-xl text-green-400">Livello Completato!</p>
            </div>
          ) : (
            <h2 className="text-5xl font-bold mb-4 text-danger">Game Over!</h2>
          )}
          
          {/* Score Display */}
          <div className="mb-6">
            <p className="text-gray-400 mb-2">Il Tuo Punteggio</p>
            <p className="text-6xl font-bold text-accent mb-2">{score}</p>
            {isNewHighScore && score > 0 && (
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-full">
                <p className="text-accent font-semibold animate-pulse">🎉 Nuovo Record!</p>
              </div>
            )}
          </div>

          {/* High Score */}
          <div className="bg-gray-950/50 rounded-lg p-4 mb-6">
            <p className="text-gray-400 text-sm">Miglior Punteggio</p>
            <p className="text-3xl font-bold text-primary">{Math.max(score, highScore)}</p>
          </div>

          {/* Level Info */}
          <div className="bg-gray-950/50 rounded-lg p-4 mb-6">
            <p className="text-gray-400 text-sm mb-1">Livello Completato</p>
            <p className="text-xl font-semibold text-secondary">{level.name}</p>
            <p className="text-sm text-gray-500">Velocità: {level.speed}</p>
          </div>

          {/* Unlock Message */}
          {shouldUnlockNext && (
            <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-6 animate-pulse">
              <p className="text-green-400 font-semibold">🔓 Livello {level.id + 1} Sbloccato!</p>
            </div>
          )}

          {/* Victory Message */}
          {levelCompleted && (
            <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-6">
              <p className="text-green-400 font-semibold">✨ Hai percorso {Math.floor(distance)} metri! ✨</p>
              <p className="text-green-300 text-sm mt-1">Pattern completato {Math.floor(distance / level.pattern.length / 10)} volte!</p>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-gray-950/50 rounded-lg p-3">
              <p className="text-gray-400 text-xs">Partite Totali</p>
              <p className="text-xl font-bold text-foreground">{stats.gamesPlayed + 1}</p>
            </div>
            <div className="bg-gray-950/50 rounded-lg p-3">
              <p className="text-gray-400 text-xs">Livello Max</p>
              <p className="text-xl font-bold text-foreground">{stats.highestLevel}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            {levelCompleted ? (
              <>
                {level.id < 10 && (
                  <button
                    onClick={onMenu}
                    className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    ➡️ Prossimo Livello
                  </button>
                )}
                <button
                  onClick={onRestart}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300"
                >
                  🔄 Rigioca Livello
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onRestart}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  🔄 Riprova
                </button>
              </>
            )}
            <button
              onClick={onMenu}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300"
            >
              🏠 Menu Principale
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

