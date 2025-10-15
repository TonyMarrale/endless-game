import { NextResponse } from 'next/server';

/**
 * API Route per leaderboard
 * 
 * Questa è una struttura placeholder per quando implementi il database.
 * 
 * Setup consigliato con Vercel:
 * 1. Vercel Postgres (https://vercel.com/docs/storage/vercel-postgres)
 * 2. Vercel KV per caching (https://vercel.com/docs/storage/vercel-kv)
 * 3. O usa Supabase come database esterno
 */

export async function GET(request: Request) {
  // TODO: Implementare query al database
  
  const { searchParams } = new URL(request.url);
  const levelId = searchParams.get('level');
  const limit = parseInt(searchParams.get('limit') || '10');

  // Placeholder response
  return NextResponse.json({
    leaderboard: [],
    message: 'Leaderboard non ancora implementato. Aggiungi un database per abilitare questa feature.',
  });
}

export async function POST(request: Request) {
  // TODO: Implementare submit score
  
  const body = await request.json();
  const { userId, levelId, score } = body;

  // Validazione
  if (!userId || !levelId || typeof score !== 'number') {
    return NextResponse.json(
      { error: 'Dati mancanti o non validi' },
      { status: 400 }
    );
  }

  // Placeholder response
  return NextResponse.json({
    success: false,
    message: 'Submit score non ancora implementato. Aggiungi un database per abilitare questa feature.',
  });
}


