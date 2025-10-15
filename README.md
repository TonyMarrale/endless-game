# 🎮 Endless Runner Game

Un gioco endless runner moderno e coinvolgente costruito con Next.js, completamente responsive e ottimizzato sia per desktop che mobile.

## ✨ Caratteristiche

- 🏃 **10 Livelli** con difficoltà crescente
- 🌍 **5 Ambienti diversi**: Città, Natura, Spazio, Deserto, Cyberpunk
- 🎨 **Tema Dark** moderno e personalizzabile
- 📱 **Completamente Responsive** - funziona perfettamente su mobile e desktop
- 💾 **Salvataggio Locale** - i progressi vengono salvati automaticamente
- 🎯 **Sistema di Punteggi** con record personali
- 🔓 **Sistema di Sblocco Livelli** progressivo
- 📊 **Statistiche Dettagliate** - traccia i tuoi progressi
- 💰 **Pronto per Ads** - struttura preparata per monetizzazione

## 🚀 Installazione e Avvio

### Prerequisiti

- Node.js 18+ 
- npm o yarn

### Setup

1. **Installa le dipendenze**:
```bash
npm install
```

2. **Avvia il server di sviluppo**:
```bash
npm run dev
```

3. **Apri il browser**:
```
http://localhost:3000
```

## 🎮 Come Giocare

### Desktop
- Premi **SPAZIO** o **CLICK** per saltare
- Premi **ESC** per mettere in pausa
- 🚀 **SALTA DI NUOVO IN ARIA** per **DOUBLE JUMP** più alto!
- 🍃 **TIENI PREMUTO SPAZIO/CLICK** mentre scendi per **PLANARE** e superare ostacoli larghi!

### Mobile
- **Tocca lo schermo** per saltare
- 🚀 **TOCCA DI NUOVO IN ARIA** per **DOUBLE JUMP** più alto!
- 🍃 **TIENI PREMUTO IL TOUCH** mentre scendi per **PLANARE** e superare ostacoli larghi!
- Usa il pulsante pausa per fermare il gioco

## 🎯 Obiettivo

Corri senza fermarti e salta gli ostacoli! Più vai avanti, più punti guadagni. Raggiungi punteggi alti per sbloccare nuovi livelli.

### 💡 Pro Tips
- 🚀 **Double Jump**: Salta mentre sei in aria per un salto più potente! Perfetto per ostacoli alti
- 🍃 **Planata**: Tieni premuto il tasto/touch mentre scendi per planare come Super Mario con la foglia!
- La planata riduce la velocità di caduta da 0.8 a 0.2, perfetta per superare ostacoli larghi
- Il double jump ha un effetto visivo luminoso 🌟
- La planata mostra un'icona foglia 🍃 e un glow verde
- Combina double jump + planata per massima distanza aerea!
- Usa la planata per attraversare sequenze di ostacoli larghi affiancati (`BB`, `MM`, `WWW`)

## 📁 Struttura del Progetto

```
endless-game/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (leaderboard, ecc.)
│   ├── layout.tsx         # Layout principale
│   ├── page.tsx           # Home page / Game container
│   └── globals.css        # Stili globali
├── components/            # Componenti React
│   ├── GameCanvas.tsx     # Engine di gioco con Canvas
│   ├── MainMenu.tsx       # Menu principale
│   ├── GameOverScreen.tsx # Schermata game over
│   ├── PauseMenu.tsx      # Menu di pausa
│   └── AdBanner.tsx       # Componente ads
├── config/                # Configurazioni
│   └── levels.ts          # Definizione livelli e ambienti
├── store/                 # State management (Zustand)
│   └── gameStore.ts       # Store globale del gioco
├── types/                 # TypeScript types
│   └── game.ts            # Tipi del gioco
├── lib/                   # Utilities
│   └── auth.ts            # Struttura per autenticazione futura
└── public/                # Asset statici
```

## 🔧 Personalizzazione

### Modificare i Livelli

I livelli sono definiti in `config/levels.ts`. Ogni livello ha:

- **speed**: Velocità di gioco (pixels/frame)
- **environment**: Tema grafico
- **pattern**: Sequenza ostacoli usando simboli (10 tipi diversi!)

#### 🎯 Simboli Ostacoli Disponibili

**Ostacoli Bassi**:
- `.` = spazio vuoto
- `_` = molto basso (25px)
- `#` = basso (40px)
- `=` = medio-basso (50px)

**Ostacoli Medi**:
- `*` = medio (60px)
- `|` = medio-alto (70px)

**Ostacoli Alti**:
- `^` = alto (80px)
- `T` = molto alto (90px)

**Ostacoli Speciali (Altezza)**:
- `H` = enorme (100px H) - **RICHIEDE DOUBLE JUMP!** 🚀

**Ostacoli Larghi**:
- `W` = muro (85px H × 50px W)
- `X` = doppio (50px H × 60px W)
- `M` = mega (70px H × 80px W) - Extra largo!
- `B` = barriera (60px H × 100px W) - LARGHISSIMO! 🧱
- `S` = super muro (90px H × 70px W) - Alto E largo!

#### 🔗 Ostacoli Affiancati (NEW!)

Ora puoi creare **combinazioni di ostacoli** mettendoli uno di fianco all'altro - **PERFETTAMENTE ATTACCATI**!

- Scrivi ostacoli **consecutivi senza spazi**: `"S#"`, `"HT"`, `"W^#"`
- Gli ostacoli sono **pixel-perfect attaccati**: ZERO gap tra loro! 
- Crea barriere impossibili: `"BB"` = 200px di larghezza! 😱
- Richiedi double jump: `"HT"` = doppio ostacolo altissimo! 🚀

**Esempi**:
- `"..S#....W^..HT..."` = 3 coppie di ostacoli affiancati
- `"###"` = triplo muro basso
- `"HT"` = enorme + molto alto = **DOUBLE JUMP OBBLIGATORIO!**

📚 **Guide complete**: 
- `PATTERN_GUIDE.md` - Esempi e tips per pattern (con sezione ostacoli affiancati!)
- `OBSTACLE_SIZES.md` - Tabella completa tutte le dimensioni!

Esempio:
```typescript
{
  id: 1,
  name: "Città Tranquilla",
  speed: 5,
  environment: "city",
  pattern: "..._...._...#......#...._....#......",
  description: "Ostacoli bassi per imparare",
  unlocked: true,
}
```

### Personalizzare i Colori

I colori degli ambienti sono in `config/levels.ts` nell'oggetto `ENVIRONMENT_COLORS`:

```typescript
export const ENVIRONMENT_COLORS = {
  city: {
    bg: '#1a1a2e',        // Background
    ground: '#16213e',     // Colore terreno
    obstacle: '#0f3460',   // Colore ostacoli
    accent: '#e94560',     // Accenti
    player: '#00adb5',     // Colore giocatore
  },
  // ... altri ambienti
}
```

### Modificare la Fisica del Gioco

In `components/GameCanvas.tsx`:

```typescript
const GRAVITY = 0.8;                      // Gravità
const JUMP_FORCE = -15;                   // Forza del salto
const DOUBLE_JUMP_FORCE = -18;            // Forza del double jump
const GROUND_HEIGHT = 100;                // Altezza del terreno
const PATTERN_REPETITIONS = 10;           // Quante volte ripetere il pattern
```

**Modifica le ripetizioni del pattern**:
```typescript
const PATTERN_REPETITIONS = 10;  // Quante volte si ripete il pattern
```
- La lunghezza del livello è calcolata come: `pattern.length * PATTERN_REPETITIONS * 150`
- Pattern di 35 caratteri con 10 ripetizioni = 52,500 metri
- **Durata livelli**: 
  - Livello 1 (velocità 5): ~3 minuti
  - Livello 5 (velocità 13): ~1.5 minuti  
  - Livello 10 (velocità 25): ~35 secondi
- Aumenta `PATTERN_REPETITIONS` per livelli più lunghi
- Diminuisci per livelli più veloci

## 💰 Monetizzazione

### Google AdSense

1. **Registrati su [Google AdSense](https://www.google.com/adsense/)**

2. **Ottieni il tuo Publisher ID**

3. **Aggiungi lo script in `app/layout.tsx`**:
```tsx
<script 
  async 
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
  crossOrigin="anonymous"
/>
```

4. **Configura i banner in `components/AdBanner.tsx`**

### Alternative

- **[Media.net](https://www.media.net/)** - Alternativa ad AdSense
- **[PropellerAds](https://propellerads.com/)** - Ads per giochi
- **[AdMaven](https://ad-maven.com/)** - Network pubblicitario per gaming

## 👤 Autenticazione e Leaderboard (Futuro)

Il progetto è predisposto per aggiungere autenticazione. Opzioni consigliate:

### 1. Clerk (Più Semplice)
```bash
npm install @clerk/nextjs
```
- UI pre-costruita
- Setup in 5 minuti
- [Documentazione Clerk](https://clerk.dev/docs)

### 2. NextAuth.js
```bash
npm install next-auth
```
- Flessibile e potente
- Supporta molti provider OAuth
- [Documentazione NextAuth](https://next-auth.js.org/)

### 3. Supabase (Con Database)
```bash
npm install @supabase/supabase-js
```
- Include database PostgreSQL
- Perfetto per leaderboard
- [Documentazione Supabase](https://supabase.com/docs)

## 🚀 Deploy su Vercel

### Deploy Automatico

1. **Push su GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tuo-username/endless-game.git
git push -u origin main
```

2. **Collega a Vercel**:
   - Vai su [vercel.com](https://vercel.com)
   - Clicca "Import Project"
   - Seleziona il tuo repository
   - Deploy automatico!

### Deploy Manuale

```bash
npm install -g vercel
vercel login
vercel
```

### Variabili d'Ambiente (Quando aggiungi database/auth)

In Vercel Dashboard → Settings → Environment Variables:

```env
DATABASE_URL=your_database_url
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=https://your-domain.vercel.app
```

## 📊 Aggiungere Database e Leaderboard

### Con Vercel Postgres

1. **Crea database in Vercel Dashboard**

2. **Installa il client**:
```bash
npm install @vercel/postgres
```

3. **Schema tabella**:
```sql
CREATE TABLE leaderboard (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  username VARCHAR(100) NOT NULL,
  level_id INTEGER NOT NULL,
  score INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_leaderboard_level ON leaderboard(level_id, score DESC);
```

4. **Implementa le API in `app/api/leaderboard/route.ts`**

## 🎨 Miglioramenti Futuri

- [ ] Suoni ed effetti sonori
- [ ] Più tipi di ostacoli
- [ ] Power-ups (scudo, doppio salto, slow-mo)
- [ ] Achievements e badges
- [ ] Modalità multiplayer
- [ ] Skin personalizzate per il personaggio
- [ ] Livelli procedurali infiniti
- [ ] Modalità sfida giornaliera
- [ ] Condivisione social

## 📱 PWA (Progressive Web App)

Il gioco è già configurato come PWA! Gli utenti possono installarlo:

**Su Mobile**:
- Safari (iOS): Tocca Share → "Aggiungi a Home"
- Chrome (Android): Menu → "Installa app"

**Su Desktop**:
- Chrome: Icona + nella barra degli indirizzi

## 🐛 Troubleshooting

### Canvas non si vede
- Controlla la console per errori
- Assicurati che il browser supporti Canvas API

### Gioco troppo veloce/lento
- Modifica la proprietà `speed` nei livelli
- Ajusta `GRAVITY` e `JUMP_FORCE` in GameCanvas.tsx

### Salvataggio non funziona
- Controlla che localStorage sia abilitato nel browser
- In modalità incognito i dati non persistono

## 📄 Licenza

Questo progetto è libero per uso personale e commerciale.

## 🤝 Contribuire

Sentiti libero di fare fork, modificare e migliorare il gioco!

## 📞 Supporto

Per domande o problemi, apri una issue su GitHub.

---

**Buon divertimento! 🎮🚀**

