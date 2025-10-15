# 🚀 Configurazione Double Jump

## Come Funziona

Il gioco ora supporta un **DOUBLE JUMP** (doppio salto) come nei platform games classici!

### Meccanica

- Primo click/spazio → Salto normale
- Secondo click/spazio **mentre sei in aria** → DOUBLE JUMP più potente! 🚀
- Puoi fare il double jump una sola volta per ogni salto
- Si resetta quando torni a terra

### Feedback Visivo

Quando si attiva un super salto:
- ✨ **Effetto glow** luminoso attorno al personaggio
- 🚀 **Icona razzo** sopra il personaggio
- 💡 **Hint** visibile nei primi secondi di gioco

## ⚙️ Personalizzazione

Tutte le costanti sono configurabili in `components/GameCanvas.tsx`:

```typescript
// Linee 13-16
const GRAVITY = 0.8;                 // Gravità standard
const JUMP_FORCE = -15;              // Forza primo salto
const DOUBLE_JUMP_FORCE = -18;       // Forza secondo salto (double jump) 🚀
const GROUND_HEIGHT = 100;           // Altezza terreno
```

### Parametri Modificabili

#### 1. `DOUBLE_JUMP_FORCE`
**Valore attuale**: `-18`  
**Valori suggeriti**:
- `-16` → Double jump moderato
- `-18` → Double jump potente (default) ✅
- `-20` → Double jump molto alto
- `-24` → Double jump estremo!

**Come modificare**:
```typescript
const DOUBLE_JUMP_FORCE = -20; // Aumenta per salti più alti
```

#### 2. `JUMP_FORCE`
**Valore attuale**: `-15`  
**Nota**: Il primo salto. Il double jump dovrebbe essere più potente per essere utile.

**Rapporto consigliato**:
```typescript
DOUBLE_JUMP_FORCE = JUMP_FORCE * 1.2  // 20% più potente
```

#### 3. `GRAVITY`
**Valore attuale**: `0.8`  
**Modifica la fisica generale**:
- `0.6` → Gravità leggera (più tempo in aria)
- `0.8` → Gravità normale (default) ✅
- `1.0` → Gravità pesante (meno tempo in aria)

## 🎨 Personalizzare il Feedback Visivo

### Effetto Glow

In `GameCanvas.tsx`, righe 200-204:
```typescript
if (isDoubleJump && player.isJumping) {
  ctx.shadowBlur = 20;           // Dimensione glow (default: 20)
  ctx.shadowColor = colors.accent; // Colore glow
}
```

**Modifiche possibili**:
- `shadowBlur = 30` → Glow più grande
- `shadowBlur = 10` → Glow più sottile
- `shadowColor = '#00ff00'` → Glow verde

### Icona Super Salto

Righe 217-222:
```typescript
if (isDoubleJump && player.isJumping) {
  ctx.fillStyle = colors.accent;
  ctx.font = 'bold 20px monospace';
  ctx.fillText('🚀', player.x + 10, player.y - 10);
}
```

**Personalizza icona**:
- Cambia `'🚀'` con `'⭐'`, `'💫'`, `'⚡'`, o qualsiasi emoji
- Modifica posizione: `player.y - 10` (più in alto) o `player.y - 20`
- Cambia dimensione font: `'bold 30px monospace'`

### Hint Iniziale

Righe 274-279:
```typescript
if (frameCount < 300) {  // Visibile per 300 frames (~5 sec)
  ctx.fillStyle = colors.player;
  ctx.font = 'bold 16px monospace';
  ctx.fillText('💡 Doppio click/spazio = SUPER SALTO! 🚀', 20, canvas.height - 20);
}
```

**Modifiche**:
- `frameCount < 600` → Mostra più a lungo
- `frameCount < 150` → Mostra meno tempo
- Cambia testo o posizione

## 🎮 Esempi di Configurazioni

### Configurazione Facile (per principianti)
```typescript
const GRAVITY = 0.7;                 // Gravità più leggera
const JUMP_FORCE = -16;              // Primo salto più alto
const DOUBLE_JUMP_FORCE = -20;       // Double jump molto potente
```

### Configurazione Normale (default) ✅
```typescript
const GRAVITY = 0.8;
const JUMP_FORCE = -15;
const DOUBLE_JUMP_FORCE = -18;
```

### Configurazione Difficile (hardcore)
```typescript
const GRAVITY = 0.9;                 // Gravità più forte
const JUMP_FORCE = -14;              // Primo salto più basso
const DOUBLE_JUMP_FORCE = -16;       // Double jump meno potente
```

### Configurazione "Moon Physics" 🌙
```typescript
const GRAVITY = 0.4;                 // Gravità ridotta
const JUMP_FORCE = -12;
const DOUBLE_JUMP_FORCE = -15;
```

### Configurazione "Triple Jump Style" (Avanzata)
```typescript
const GRAVITY = 0.8;
const JUMP_FORCE = -14;              // Primo salto moderato
const DOUBLE_JUMP_FORCE = -20;       // Double jump molto più potente!
// Crea un contrasto marcato tra i due salti
```

## 🧪 Testing

Per testare le modifiche:

1. Modifica le costanti in `GameCanvas.tsx`
2. Salva il file
3. Il dev server si ricaricherà automaticamente
4. Prova i salti nel gioco
5. Ajusta finché non è perfetto!

## 📊 Bilanciamento

### Quando Aumentare DOUBLE_JUMP_FORCE:
- Ostacoli troppo alti nei livelli difficili
- Feedback dei giocatori che è troppo difficile
- Vuoi rendere il gioco più arcade/casual
- Il double jump non sembra abbastanza utile

### Quando Diminuire DOUBLE_JUMP_FORCE:
- Il double jump rende il gioco troppo facile
- Vuoi che i giocatori usino strategicamente il double jump
- Target audience hardcore gamers

### Segnali di Buon Bilanciamento:
- ✅ Il double jump è chiaramente più potente del primo salto
- ✅ I giocatori capiscono immediatamente la meccanica
- ✅ Differenza visibile e "rewarding" tra i due salti
- ✅ Il double jump è utile ma non obbligatorio per livelli facili
- ✅ Indispensabile per superare ostacoli nei livelli difficili

## 🚀 Features Future (idee)

Possibili espansioni della meccanica:

- [ ] **Triple Jump**: Tre click = salto ancora più alto
- [ ] **Combo System**: Super salti consecutivi = bonus punti
- [ ] **Stamina Bar**: Limite al numero di super salti
- [ ] **Power-up**: Potenziamenti temporanei al super salto
- [ ] **Particle Effects**: Effetti particellari al lancio
- [ ] **Sound Effects**: Suono distintivo per super salto
- [ ] **Achievement**: "Super Jumper - 100 super salti"

## 📝 Note Tecniche

### Performance
- Il rilevamento doppio click usa `Date.now()` (molto performante)
- Nessun impatto su FPS
- Compatibile con touch, mouse e keyboard

### Compatibilità
- ✅ Desktop (keyboard + mouse)
- ✅ Mobile (touch)
- ✅ Tablet
- ✅ Tutti i browser moderni

### Accessibilità
- La finestra di 300ms è accessibile per la maggior parte degli utenti
- L'hint visivo aiuta la scoperta della meccanica
- Il salto normale rimane sempre utilizzabile

---

**Divertiti a personalizzare il tuo super salto! 🎮🚀**

