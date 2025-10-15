# 📝 Changelog

## [1.6.0] - 2024-10-14

### 🍃 SUPER Feature: Planata (Glide)!

#### 🎮 Meccanica Ispirata a Super Mario
- **NUOVA ABILITÀ**: Planata come Super Mario con la foglia! 🍃
- **Attivazione**: Tieni premuto SPAZIO/Click/Touch mentre scendi
- **Effetto**: Gravità ridotta (0.2 invece di 0.8) per discesa lenta e controllata
- **Velocità massima di caduta**: 2 pixel/frame invece di normale

#### 🚀 Sistema di Input Avanzato
- **Long Press Detection**: Rileva quando il tasto è tenuto premuto
- **Supporto completo**:
  - ⌨️ Keyboard: Hold SPACE
  - 🖱️ Mouse: Hold Click
  - 📱 Touch: Hold Touch
- Event handlers separati per keydown/keyup, mousedown/mouseup, touchstart/touchend

#### 🎨 Feedback Visivo
- **Icona foglia** 🍃 durante la planata
- **Glow verde** (#90EE90) intorno al player
- **Priorità visiva**: Planata > Double Jump per chiarezza

#### 💡 Gameplay Balance
- Perfetto per **superare ostacoli larghi** affiancati
- Complementare al double jump (altezza vs distanza)
- Sequenze killer: `BB` (200px), `WWW` (150px), `MMM` (240px)
- Combina double jump + planata per massima distanza aerea!

#### 🛠️ Dettagli Tecnici
- Gravità planata: `0.2` (vs normale `0.8`)
- Velocità max caduta: `2` px/frame (vs illimitata)
- Condizioni: in aria + scendendo (velocityY > 0) + tasto premuto
- Reset automatico al tocco del suolo

**Game changer per ostacoli larghi!** 🎯🍃

---

## [1.5.0] - 2024-10-14

### 🔗 MEGA Feature: Ostacoli Affiancati!

#### 🎮 Sistema Innovativo di Combinazione Ostacoli
- **RIVOLUZIONARIO**: Ora puoi mettere ostacoli uno di fianco all'altro!
- Scrivi ostacoli consecutivi **senza spazi** per farli apparire **COMPLETAMENTE ATTACCATI**
- Esempio: `"S#"` = Super muro + ostacolo basso perfettamente affiancati
- Esempio: `"HT"` = Enorme + Molto alto uno attaccato all'altro
- Esempio: `"W^#"` = Muro + Alto + Basso in sequenza attaccata

#### 🚀 Meccanica Avanzata
- **Spawn attaccato automatico**: Il sistema rileva ostacoli consecutivi
- Gli ostacoli vengono posizionati **pixel-perfect** uno attaccato all'altro
- **ZERO gap** tra ostacoli consecutivi: `x2 = x1 + width1`
- Spawn ricorsivo istantaneo per catene di ostacoli
- Crea barriere impossibili da superare senza double jump!

#### 🏗️ Possibilità Creative Infinite
- Combina qualsiasi ostacolo: `"S#"`, `"HT"`, `"BW"`, `"TMX"`
- Crea muri multipli: `"###"`, `"WWW"`, `"SSS"`
- Alterna altezze: `"#^#"`, `"_T_"`, `"=H="`
- Pattern complessi: `"S#..W^..HT#"`

#### 💡 Design Tips
- `"HT"` = Doppia altezza impossibile da saltare normalmente
- `"S#"` = Muro largo seguito da ostacolo basso
- `"W^#"` = Sequenza crescente di difficoltà
- `"BB"` = Doppia barriera = 200px di larghezza! 😱

**Game changer totale!** 🎯

---

## [1.4.1] - 2024-10-14

### ✨ Espansione: Ostacoli Extra Larghi

#### 🧱 Aggiunti 3 Nuovi Ostacoli Larghi!
- **NUOVO**: `M` = Mega (70px H × 80px W) - Extra largo!
- **NUOVO**: `B` = Barriera (60px H × 100px W) - LARGHISSIMO! 🧱
- **NUOVO**: `S` = Super Muro (90px H × 70px W) - Alto E largo!

#### 📚 Nuova Documentazione
- **NUOVO**: `OBSTACLE_SIZES.md` - Tabella completa con tutte le dimensioni
- Visualizzazioni grafiche altezza vs larghezza
- Pattern template pronti per ogni difficoltà
- Pro tips per combinare ostacoli larghi e alti

**Totale ostacoli**: 13 tipi diversi! (5 larghi, 8 standard)

---

## [1.4.0] - 2024-10-14

### 🎨 Major Feature: Sistema Ostacoli Multi-Altezza

#### 🏔️ 10 Tipi di Ostacoli Diversi!
- **Sistema completo** con variazioni di altezza e larghezza!

**Ostacoli Bassi**:
- `_` = Molto basso (25px) - super facile
- `#` = Basso (40px) - standard
- `=` = Medio-basso (50px)

**Ostacoli Medi**:
- `*` = Medio (60px)
- `|` = Medio-alto (70px)

**Ostacoli Alti**:
- `^` = Alto (80px)
- `T` = Molto alto (90px) - richiede quasi double jump

**Ostacoli Speciali**:
- `H` = Enorme (100px) - **RICHIEDE DOUBLE JUMP!** 🚀
- `W` = Muro largo (85px altezza, 50px larghezza)
- `X` = Doppio ostacolo (50px, 60px larghezza)

#### 📚 Documentazione
- **NUOVO**: `PATTERN_GUIDE.md` - Guida completa 40+ esempi
- Tabella riferimento veloce con tutte le altezze
- Tips per design pattern bilanciati
- Template per creare livelli personalizzati

#### 🎮 Livelli Aggiornati
- Tutti i 10 livelli riprogettati con nuova varietà
- Progressione difficulty bilanciata con altezze crescenti
- Livelli 1-3: Ostacoli bassi per imparare
- Livelli 4-6: Mix di altezze, double jump utile
- Livelli 7-9: Ostacoli alti, double jump necessario
- Livello 10: Ostacoli enormi (`H`), double jump obbligatorio! 👑

---

## [1.3.1] - 2024-10-14

### 🔧 Bug Fix

#### ⏱️ Durata Livelli Corretta
- **RISOLTO**: I livelli ora durano il tempo giusto!
- Aumentato moltiplicatore da 10 a 150
- Formula finale: `pattern.length * PATTERN_REPETITIONS * 150`
- **Durate reali**:
  - Livello 1 (velocità 5): ~3 minuti
  - Livello 5 (velocità 13): ~1.5 minuti
  - Livello 10 (velocità 25): ~35 secondi
- I livelli più veloci sono anche più corti, creando progressione bilanciata

---

## [1.3.0] - 2024-10-14

### 🎮 Gameplay Improvements

#### 📏 Lunghezza Livello Basata su Pattern
- **CAMBIATO**: La lunghezza del livello ora dipende dal pattern!
- Formula: `pattern.length * PATTERN_REPETITIONS * 150`
- Pattern più lunghi = livelli più lunghi
- Più logico e coerente con il design del gioco
- Mostra quante volte hai completato il pattern nella schermata vittoria
- Facilmente configurabile con `PATTERN_REPETITIONS`

**Esempio**: Pattern di 35 caratteri × 10 ripetizioni × 150 metri = 52,500 metri

---

## [1.2.2] - 2024-10-14

### ✨ UI Improvements

#### 🏆 Schermata Vittoria Personalizzata
- **NUOVO**: Quando completi un livello vedi "🏁 Vittoria!" invece di "Game Over"
- Bordo verde e colori festosi per la vittoria
- Messaggio dinamico con distanza percorsa
- Bottone "➡️ Prossimo Livello" prominente
- Animazione pulse sul messaggio di sblocco
- Bottoni diversi per vittoria vs sconfitta

---

## [1.2.1] - 2024-10-14

### 🐛 Bug Fixes Critici

#### ⏸️ Sistema Pausa Riparato
- **RISOLTO**: Il gioco non si resetta più quando metti in pausa!
- GameCanvas rimane montato durante la pausa
- Lo stato del gioco (score, distanza, ostacoli) viene preservato
- Pausa ora funziona perfettamente

#### 🏁 Sistema Completamento Livelli
- **NUOVO**: I livelli ora hanno una fine!
- Devi raggiungere **5000 metri** per completare un livello
- **Progress bar** visiva mostra quanto manca al traguardo
- Messaggio "🏁 Quasi al traguardo!" all'80% di completamento
- Sblocco automatico del livello successivo al completamento
- Contatore distanza mostra "X/5000m"

### ✨ Miglioramenti UI
- Progress bar con percentuale di completamento
- Indicatore visivo distanza obiettivo
- Feedback quando sei vicino al completamento

---

## [1.2.0] - 2024-10-14

### ⚡ Performance & Gameplay

#### 🚀 Aumento Velocità Globale
- **Tutti i livelli sono significativamente più veloci** (incremento medio ~85%)
- Livello 1: 3 → **5** (+67%)
- Livello 5: 7 → **13** (+86%)
- Livello 10: 13 → **25** (+92%)
- Gameplay più dinamico e adrenalinico
- Descrizioni livelli aggiornate

#### 🐛 Bug Fixes
- **RISOLTO**: Distanza che si resettava durante il gioco
- Ottimizzato rendering per evitare re-render inutili
- Utilizzati `useRef` per persistenza tra render

### 🔧 Modifiche Tecniche
- Convertite variabili critiche in refs (`distanceRef`, `scoreRef`, `frameCountRef`)
- Rimossa dipendenza `score` dal `useEffect`
- Performance migliorate con meno re-render

---

## [1.1.1] - 2024-10-14

### 🔧 Fix & Improvements

#### 🚀 Sistema Double Jump (Revisione Completa)
- **CAMBIATO**: Da doppio click rapido a classico double jump
- **Meccanica**: Salta mentre sei in aria per un secondo salto più potente
- Più intuitivo e affidabile
- Compatibile con tutti i dispositivi
- Il secondo salto è 20% più potente del primo

### 📚 Documentazione
- Aggiornati tutti i file docs per riflettere la nuova meccanica
- Chiarite le istruzioni in-game

---

## [1.1.0] - 2024-10-14

### ✨ Nuove Features

#### 🚀 Sistema Super Salto (Deprecato - vedi 1.1.1)
- ~~Doppio click/spazio per salto potenziato più alto~~
- Sostituito con sistema double jump più affidabile

#### 🎨 Feedback Visivi
- **Effetto glow** luminoso durante super salto
- **Icona razzo** 🚀 sopra il personaggio
- **Hint tutorial** nei primi 5 secondi di gioco

#### 📚 Documentazione
- Aggiunto `SUPER_JUMP_CONFIG.md` con guida completa alla personalizzazione
- Aggiornato README con istruzioni super salto
- Aggiornato QUICKSTART con nuova meccanica
- Aggiornato FEATURES con lista caratteristiche

### 🔧 Modifiche Tecniche

**File modificati:**
- `components/GameCanvas.tsx`
  - Aggiunte costanti `SUPER_JUMP_FORCE` e `DOUBLE_JUMP_WINDOW`
  - Implementato tracking timestamp salti
  - Aggiunta logica rilevamento doppio input
  - Integrati effetti visivi super salto
  
- `components/MainMenu.tsx`
  - Aggiunta sezione "Pro Tip" con istruzioni super salto
  - Migliorata UI istruzioni di gioco

### 🎮 Gameplay

**Valori di default:**
```
JUMP_FORCE: -15
SUPER_JUMP_FORCE: -22 (47% più potente)
DOUBLE_JUMP_WINDOW: 300ms
```

**Come attivare:**
- Desktop: Doppio click o doppio spazio rapido
- Mobile: Doppio tocco rapido

### 🔄 Compatibilità

- ✅ Retrocompatibile (salto normale funziona come prima)
- ✅ Funziona su tutti i dispositivi
- ✅ Nessun impatto su performance
- ✅ Configurabile facilmente

---

## [1.0.0] - 2024-10-14

### 🎉 Release Iniziale

#### Features Core
- 🎮 10 livelli con difficoltà progressiva
- 🌍 5 ambienti diversi (City, Nature, Space, Desert, Cyberpunk)
- 🎨 Tema dark moderno e personalizzabile
- 📱 Design completamente responsive
- 💾 Salvataggio locale con localStorage
- 🏆 Sistema punteggi e high scores
- 🔓 Sistema di sblocco livelli progressivo
- 📊 Statistiche dettagliate giocatore
- 💰 Integrazione ads preparata (placeholder)
- 👤 Struttura autenticazione futura

#### Stack Tecnologico
- Next.js 14 (App Router)
- TypeScript 100%
- Tailwind CSS
- Zustand (state management)
- Canvas API (rendering)
- PWA Ready

#### Gameplay
- Endless runner con ostacoli
- Sistema pattern ostacoli configurabile
- Fisica realistica
- Collision detection precisa
- 5 tipi di ostacoli diversi

#### Documentazione
- README completo
- QUICKSTART per iniziare velocemente
- DEPLOY guide per Vercel
- FEATURES lista dettagliata
- PROJECT_SUMMARY riepilogo tecnico
- ENV_SETUP per configurazione

---

## Pianificazione Future Releases

### [1.2.0] - Previsto
- 🔊 Sistema audio (musica e SFX)
- 🎨 Più tipi di ostacoli
- 🌟 Effetti particellari
- 🏆 Sistema achievement
- 📱 Miglioramenti mobile UX

### [2.0.0] - Previsto
- 👤 Sistema autenticazione completo
- 📊 Leaderboard globale
- 🌐 Condivisione social
- 💎 Sistema power-ups
- 🎮 Modalità multiplayer
- 💳 Integrazione payment (skin, power-ups)

---

**Per dettagli tecnici, vedi i file di documentazione specifici.**

