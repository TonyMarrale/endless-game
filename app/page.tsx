'use client';

import { useState, useEffect } from 'react';
import { Level } from '@/types/game';
import { useGameStore } from '@/store/gameStore';
import MainMenu from '@/components/MainMenu';
import GameCanvas from '@/components/GameCanvas';
import GameOverScreen from '@/components/GameOverScreen';
import PauseMenu from '@/components/PauseMenu';
import AdBanner from '@/components/AdBanner';

type GameView = 'menu' | 'playing' | 'gameover' | 'paused';

export default function Home() {
  const [view, setView] = useState<GameView>('menu');
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [levelCompleted, setLevelCompleted] = useState(false);
  const [finalDistance, setFinalDistance] = useState(0);
  
  const { score, saveStats, resetGame } = useGameStore();

  useEffect(() => {
    // Load stats on mount
    useGameStore.getState().loadStats();
  }, []);

  // ESC key for pause
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (view === 'playing') {
          setView('paused');
        } else if (view === 'paused') {
          setView('playing');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view]);

  const handleStartGame = (level: Level) => {
    setSelectedLevel(level);
    setView('playing');
    setLevelCompleted(false);
    resetGame();
  };

  const handleGameOver = (completed: boolean = false, distance: number = 0) => {
    saveStats();
    setLevelCompleted(completed);
    setFinalDistance(distance);
    setView('gameover');
  };

  const handleRestart = () => {
    if (selectedLevel) {
      resetGame();
      setLevelCompleted(false);
      setView('playing');
    }
  };

  const handleBackToMenu = () => {
    setView('menu');
    setSelectedLevel(null);
    resetGame();
  };

  const handleResume = () => {
    setView('playing');
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Top Ad Banner */}
      {view === 'menu' && (
        <div className="w-full flex justify-center pt-4">
          <AdBanner format="horizontal" slot="top-banner" />
        </div>
      )}

      {/* Main Content */}
      {view === 'menu' && (
        <MainMenu onStartGame={handleStartGame} />
      )}

      {(view === 'playing' || view === 'paused') && selectedLevel && (
        <div className="game-container h-screen flex flex-col">
          {/* Game Header */}
          <div className="bg-gray-900/90 backdrop-blur p-4 flex justify-between items-center border-b border-gray-800">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setView('paused')}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                ⏸️ Pausa
              </button>
              <div className="text-lg font-semibold text-primary">
                {selectedLevel.name}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-400">
                Velocità: <span className="text-accent font-bold">{selectedLevel.speed}</span>
              </div>
            </div>
          </div>

          {/* Game Canvas */}
          <div className="flex-1 relative">
            {/* GameCanvas rimane sempre montato per mantenere lo stato */}
            <GameCanvas 
              level={selectedLevel} 
              onGameOver={handleGameOver}
              isPaused={view === 'paused'}
            />
            
            {/* Pause Overlay */}
            {view === 'paused' && (
              <PauseMenu onResume={handleResume} onMenu={handleBackToMenu} />
            )}
          </div>

          {/* Instructions Footer (Mobile) */}
          <div className="md:hidden bg-gray-900/90 backdrop-blur p-3 text-center text-sm text-gray-400 border-t border-gray-800">
            Tocca lo schermo per saltare
          </div>
        </div>
      )}

      {view === 'gameover' && selectedLevel && (
        <>
          <GameOverScreen
            score={score}
            level={selectedLevel}
            onRestart={handleRestart}
            onMenu={handleBackToMenu}
            levelCompleted={levelCompleted}
            distance={finalDistance}
          />
          
          {/* Bottom Ad Banner on Game Over */}
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
            <AdBanner format="horizontal" slot="gameover-banner" />
          </div>
        </>
      )}
    </main>
  );
}

