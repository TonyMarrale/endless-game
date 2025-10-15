'use client';

import { useEffect, useState } from 'react';
import { Level } from '@/types/game';
import { getUnlockedLevels } from '@/store/gameStore';
import { useGameStore } from '@/store/gameStore';

interface MainMenuProps {
  onStartGame: (level: Level) => void;
}

export default function MainMenu({ onStartGame }: MainMenuProps) {
  const [levels, setLevels] = useState<Level[]>([]);
  const stats = useGameStore(state => state.stats);

  useEffect(() => {
    setLevels(getUnlockedLevels());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-gray-900 text-foreground p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 pt-8">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Endless Runner
          </h1>
          <p className="text-xl text-gray-400">
            Salta gli ostacoli e corri verso l&apos;infinito!
          </p>
        </header>

        {/* Stats Summary */}
        <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-4 text-primary">Le Tue Statistiche</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900/50 p-4 rounded-lg">
              <p className="text-gray-400 text-sm">Partite Giocate</p>
              <p className="text-3xl font-bold text-accent">{stats.gamesPlayed}</p>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg">
              <p className="text-gray-400 text-sm">Livello Massimo</p>
              <p className="text-3xl font-bold text-secondary">{stats.highestLevel}</p>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg">
              <p className="text-gray-400 text-sm">Distanza Totale</p>
              <p className="text-3xl font-bold text-primary">{Math.floor(stats.totalDistance)}m</p>
            </div>
          </div>
        </div>

        {/* Level Selection */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Scegli il Livello</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {levels.map((level) => {
              const bestScore = stats.bestScores[level.id] || 0;
              return (
                <button
                  key={level.id}
                  onClick={() => level.unlocked && onStartGame(level)}
                  disabled={!level.unlocked}
                  className={`
                    relative p-6 rounded-xl transition-all duration-300 border-2
                    ${level.unlocked
                      ? 'bg-gray-800/70 hover:bg-gray-700/70 border-primary hover:border-accent hover:scale-105 cursor-pointer'
                      : 'bg-gray-900/30 border-gray-700 cursor-not-allowed opacity-50'
                    }
                  `}
                >
                  {!level.unlocked && (
                    <div className="absolute top-3 right-3">
                      <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl font-bold text-primary">
                        Livello {level.id}
                      </span>
                      <span className="px-2 py-1 bg-secondary/20 text-secondary text-xs rounded-full">
                        Velocità: {level.speed}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2">{level.name}</h3>
                    <p className="text-sm text-gray-400 mb-3">{level.description}</p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500 capitalize">
                        🌍 {level.environment}
                      </span>
                      {bestScore > 0 && (
                        <span className="text-accent font-semibold">
                          Best: {bestScore}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-4 text-accent">Come Giocare</h3>
          <div className="grid md:grid-cols-2 gap-4 text-gray-300 mb-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⌨️</span>
              <div>
                <p className="font-semibold">Desktop</p>
                <p className="text-sm text-gray-400">Premi SPAZIO o CLICK per saltare</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <p className="font-semibold">Mobile</p>
                <p className="text-sm text-gray-400">Tocca lo schermo per saltare</p>
              </div>
            </div>
          </div>
          
          {/* Pro Tips */}
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-accent/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🚀</span>
                <p className="font-bold text-accent">Pro Tip #1: Double Jump!</p>
              </div>
              <p className="text-sm text-gray-300">
                Puoi <strong>saltare una seconda volta mentre sei in aria</strong> per un <strong>SUPER SALTO</strong> più potente! 
                Perfetto per superare ostacoli difficili. 💪
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-500/20 to-green-400/20 border border-green-400/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🍃</span>
                <p className="font-bold text-green-400">Pro Tip #2: Planata!</p>
              </div>
              <p className="text-sm text-gray-300">
                <strong>Tieni premuto</strong> SPAZIO/Click/Touch mentre scendi per <strong>PLANARE</strong> come Super Mario con la foglia! 
                Scendi più lentamente e superi ostacoli larghi con facilità! 🏃‍♂️
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

