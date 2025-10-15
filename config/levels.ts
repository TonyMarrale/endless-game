import { Level } from '@/types/game';

/**
 * SISTEMA DI MAPPATURA LIVELLI CON ALTEZZE E LARGHEZZE MULTIPLE
 * 
 * Pattern: stringa di simboli che definiscono gli ostacoli
 * 
 * OSTACOLI BASSI (facili da saltare):
 * - '.' = spazio vuoto (nessun ostacolo)
 * - '_' = molto basso (25px H × 30px W) - super facile
 * - '#' = basso (40px H × 30px W) - standard facile
 * - '=' = medio-basso (50px H × 32px W)
 * 
 * OSTACOLI MEDI (richiedono timing):
 * - '*' = medio (60px H × 35px W) - salto standard
 * - '|' = medio-alto (70px H × 30px W) - richiede buon timing
 * 
 * OSTACOLI ALTI (difficili):
 * - '^' = alto (80px H × 35px W) - salto perfetto
 * - 'T' = molto alto (90px H × 38px W) - quasi impossibile con salto singolo
 * 
 * OSTACOLI SPECIALI ALTEZZA (estremi):
 * - 'H' = enorme (100px H × 40px W) - RICHIEDE DOUBLE JUMP! 🚀
 * 
 * OSTACOLI LARGHI (difficili da evitare):
 * - 'W' = muro (85px H × 50px W) - largo
 * - 'X' = doppio (50px H × 60px W) - molto largo
 * - 'M' = mega (70px H × 80px W) - extra largo!
 * - 'B' = barriera (60px H × 100px W) - LARGHISSIMO! 🧱
 * - 'S' = super muro (90px H × 70px W) - alto E largo!
 * 
 * OSTACOLI AFFIANCATI (nuova feature!):
 * - Puoi mettere ostacoli uno di fianco all'altro senza spazi!
 * - Esempio: "S#" = Super muro + ostacolo basso affiancati
 * - Esempio: "HT" = Enorme + Molto alto uno vicino all'altro
 * - Esempio: "W^#" = Muro + Alto + Basso in sequenza ravvicinata
 * - Crea combinazioni impossibili da superare senza double jump!
 * 
 * Il pattern si ripete in loop durante il gioco.
 * Più lungo il pattern, più variata è la sequenza.
 * Usa 'H', 'T', 'S' per forzare l'uso del double jump!
 * Usa 'M', 'B' per ostacoli larghi difficili da evitare!
 * Usa combinazioni consecutive per sfide estreme!
 */

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "Città Tranquilla",
    speed: 5,
    environment: "city",
    pattern: "..._...._...#......#...._....#......",
    description: "Inizia il tuo viaggio. Ostacoli bassi per imparare!",
    unlocked: true,
  },
  {
    id: 2,
    name: "Parco Urbano",
    speed: 7,
    environment: "nature",
    pattern: "..#...=..#....#..=...#....#..#....",
    description: "Variazioni di altezza! Impara il ritmo.",
    unlocked: false,
  },
  {
    id: 3,
    name: "Centro Città",
    speed: 9,
    environment: "city",
    pattern: "..#..=..*...#..=...*..#..*...#....",
    description: "Ostacoli medi! Timing più preciso richiesto.",
    unlocked: false,
  },
  {
    id: 4,
    name: "Foresta Incantata",
    speed: 11,
    environment: "nature",
    pattern: ".#.=..*..#.|..=...*.|..#.|........",
    description: "Alberi alti! Salti più difficili.",
    unlocked: false,
  },
  {
    id: 5,
    name: "Deserto Rovente",
    speed: 13,
    environment: "desert",
    pattern: ".#..*.|..^..*.|..#...^.|..#.......",
    description: "Cactus giganti! Il double jump è utile qui.",
    unlocked: false,
  },
  {
    id: 6,
    name: "Metropoli Futuristica",
    speed: 15,
    environment: "cyberpunk",
    pattern: "#..*.|..^.W..#..^.|...*.|..#......",
    description: "Grattacieli e muri! Double jump consigliato!",
    unlocked: false,
  },
  {
    id: 7,
    name: "Stazione Spaziale",
    speed: 17,
    environment: "space",
    pattern: "#.|..^.T..*.|..^..T..#.|..T........",
    description: "Strutture altissime! Double jump necessario!",
    unlocked: false,
  },
  {
    id: 8,
    name: "Tempesta Cyber",
    speed: 19,
    environment: "cyberpunk",
    pattern: "*.^.W..T.|.^..|.T.W..^.|...........",
    description: "Ostacoli estremi! Master del double jump!",
    unlocked: true,
  },
  {
    id: 9,
    name: "Vuoto Cosmico",
    speed: 21,
    environment: "space",
    pattern: "^.T.H..|.T.^..H.W.T.^.H............",
    description: "OSTACOLI ENORMI! Double jump obbligatorio! 🚀",
    unlocked: true,
  },
  {
    id: 10,
    name: "Leggenda Infinita",
    speed: 25,
    environment: "space",
    pattern: "H.T.H.W.T.H.|.T.H.W.H.T.H..........",
    description: "IMPOSSIBILE! Solo i veri maestri arrivano qui! 👑",
    unlocked: true,
  },
  {
    id: 11,
    name: "🔗 La Grande Muraglia",
    speed: 13,
    environment: "city",
    pattern: ".S#....W^#....HT....BB.....###..._=*^..",
    //        ↑↑    ↑↑↑    ↑↑    ↑↑     ↑↑↑    ↑↑↑↑
    //        ||    |||    ||    ||     |||    ||||
    //        ||    |||    ||    ||     |||    Scala crescente (25→80px)
    //        ||    |||    ||    ||     Triplo basso attaccato (90px largo)
    //        ||    |||    ||    Doppia barriera attaccata (200px!)
    //        ||    |||    Enorme+Alto attaccati - DOUBLE JUMP OBBLIGATORIO! 🚀
    //        ||    Muro+Alto+Basso attaccati (50+35+30=115px largo!)
    //        Super muro+Basso attaccati PIXEL-PERFECT
    description: "🔗 OSTACOLI PERFETTAMENTE ATTACCATI! Zero gap! 🚀",
    unlocked: true,
  }
];

// Colori degli ambienti per personalizzazione grafica
export const ENVIRONMENT_COLORS = {
  city: {
    bg: '#1a1a2e',
    ground: '#16213e',
    obstacle: '#0f3460',
    accent: '#e94560',
    player: '#00adb5',
  },
  nature: {
    bg: '#0d1b2a',
    ground: '#1b263b',
    obstacle: '#2d5016',
    accent: '#52b788',
    player: '#95d5b2',
  },
  space: {
    bg: '#03071e',
    ground: '#370617',
    obstacle: '#6a040f',
    accent: '#9d0208',
    player: '#dc2f02',
  },
  desert: {
    bg: '#231f20',
    ground: '#3d2817',
    obstacle: '#6b4423',
    accent: '#f4a261',
    player: '#e76f51',
  },
  cyberpunk: {
    bg: '#0a0e27',
    ground: '#1a1a2e',
    obstacle: '#16213e',
    accent: '#e21b5a',
    player: '#00fff5',
  },
};

