export type GameState = 'menu' | 'playing' | 'paused' | 'gameover';

export type Environment = 'city' | 'nature' | 'space' | 'desert' | 'cyberpunk';

export interface Level {
  id: number;
  name: string;
  speed: number; // pixels per frame
  environment: Environment;
  pattern: string; // Pattern degli ostacoli usando simboli
  description: string;
  unlocked: boolean;
}

export interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  velocityY: number;
  isJumping: boolean;
  isGrounded: boolean;
}

export interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string; // Tipo di ostacolo basato sul simbolo
}

export interface GameScore {
  current: number;
  best: number;
  distance: number;
}

export interface GameStats {
  gamesPlayed: number;
  highestLevel: number;
  totalDistance: number;
  bestScores: { [levelId: number]: number };
}


