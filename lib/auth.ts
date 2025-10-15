/**
 * Struttura per futura autenticazione utenti
 * 
 * Opzioni consigliate per implementazione:
 * 
 * 1. NextAuth.js (https://next-auth.js.org/)
 *    - Supporta email/password, OAuth (Google, GitHub, ecc.)
 *    - Facile integrazione con Vercel
 * 
 * 2. Clerk (https://clerk.dev/)
 *    - UI pre-costruita
 *    - Gestione completa utenti
 *    - Free tier generoso
 * 
 * 3. Supabase Auth (https://supabase.com/docs/guides/auth)
 *    - Include database PostgreSQL
 *    - Realtime capabilities
 *    - Ottimo per leaderboard
 */

export interface User {
  id: string;
  email?: string;
  username: string;
  avatar?: string;
  createdAt: Date;
}

export interface UserProfile {
  userId: string;
  highestLevel: number;
  totalScore: number;
  gamesPlayed: number;
  achievements: string[];
  stats: {
    [levelId: number]: {
      bestScore: number;
      completions: number;
      bestTime?: number;
    };
  };
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar?: string;
  score: number;
  level: number;
  timestamp: Date;
}

// Placeholder functions - implement quando si aggiunge autenticazione

export async function getCurrentUser(): Promise<User | null> {
  // TODO: Implementare con provider di autenticazione
  return null;
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  // TODO: Fetch da database
  return null;
}

export async function updateUserProfile(userId: string, data: Partial<UserProfile>): Promise<void> {
  // TODO: Update database
}

export async function getLeaderboard(levelId?: number, limit: number = 10): Promise<LeaderboardEntry[]> {
  // TODO: Fetch da database con query ordinata per score
  return [];
}

export async function submitScore(userId: string, levelId: number, score: number): Promise<void> {
  // TODO: Submit score al database
}


