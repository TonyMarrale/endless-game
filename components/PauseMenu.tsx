'use client';

interface PauseMenuProps {
  onResume: () => void;
  onMenu: () => void;
}

export default function PauseMenu({ onResume, onMenu }: PauseMenuProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-40">
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 max-w-sm w-full border-2 border-primary shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-8 text-primary">Pausa</h2>
        
        <div className="space-y-4">
          <button
            onClick={onResume}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
          >
            ▶️ Continua
          </button>
          
          <button
            onClick={onMenu}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300"
          >
            🏠 Menu Principale
          </button>
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          Premi ESC per riprendere il gioco
        </p>
      </div>
    </div>
  );
}


