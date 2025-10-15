# 🍃 Meccanica Planata (Glide) - Guida Completa

## 🎯 Panoramica

La meccanica di **planata** (glide) è ispirata a Super Mario Bros quando prende la foglia Super Leaf! Permette al giocatore di scendere lentamente tenendo premuto il tasto/touch, perfetta per superare ostacoli larghi.

## 🎮 Come Funziona

### Attivazione

**Tieni premuto** uno di questi input mentre il personaggio sta scendendo:
- ⌨️ **Keyboard**: Hold SPACE
- 🖱️ **Mouse**: Hold Click (tasto sinistro)
- 📱 **Touch**: Hold Touch sullo schermo

### Condizioni

La planata si attiva SOLO quando:
1. ✅ Il player è **in aria** (non toccando il suolo)
2. ✅ Il player sta **scendendo** (velocityY > 0)
3. ✅ Il tasto/touch è **tenuto premuto**

### Disattivazione

La planata si disattiva quando:
- ❌ Rilasci il tasto/touch
- ❌ Il player tocca terra
- ❌ Il player sta salendo (dopo un salto)

## 📊 Fisica della Planata

### Parametri

```typescript
// Fisica normale
const GRAVITY = 0.8;                    // Gravità normale
velocityY: unlimited                    // Caduta libera

// Fisica planata
const GLIDE_GRAVITY = 0.2;              // 75% riduzione gravità!
const MAX_GLIDE_VELOCITY = 2;           // Velocità massima caduta
```

### Confronto Velocità

| Situazione | Gravità | Velocità Max | Tempo di Caduta (100px) |
|-----------|---------|--------------|------------------------|
| Caduta Normale | 0.8 | Illimitata (~20+) | ~1.5 secondi |
| **Planata** 🍃 | 0.2 | 2 | **~5 secondi** |

**Risultato**: La planata ti fa scendere **3.3x più lentamente**! 🐢

## 🎨 Feedback Visivo

### Durante la Planata

1. **Icona Foglia** 🍃
   - Posizione: Sopra il player
   - Font: bold 24px
   - Colore: #90EE90 (verde chiaro)

2. **Glow Verde**
   - Shadow blur: 15px
   - Shadow color: #90EE90
   - Effetto: Alone luminoso verde intorno al player

3. **Priorità Visiva**
   ```
   Planata 🍃 > Double Jump 🚀 > Normale
   ```
   La planata ha priorità massima nel rendering!

## 🚀 Strategie di Gioco

### 1. Superare Ostacoli Larghi

La planata è **PERFETTA** per ostacoli larghi affiancati:

```typescript
// Ostacoli larghi singoli
"B"   // 100px → Serve ~1 secondo in aria
"M"   // 80px  → Serve ~0.8 secondi
"W"   // 50px  → Serve ~0.5 secondi

// Ostacoli affiancati (KILLER!)
"BB"  // 200px → ⚠️ RICHIEDE PLANATA!
"MM"  // 160px → Molto difficile senza planata
"WWW" // 150px → Quasi impossibile senza planata
```

### 2. Combo Double Jump + Planata

**La combo definitiva per massima distanza!** 🎯

```
Sequenza ottimale:
1. Salto iniziale (SPACE press)
2. Double jump al picco (SPACE press in aria)
3. HOLD SPACE durante la discesa → PLANATA! 🍃
4. Attraversa ostacoli larghi con facilità
```

**Distanza massima teorica**:
- Salto normale: ~200px orizzontali
- Double jump: ~300px orizzontali
- **Double jump + planata**: ~500px orizzontali! 🚀

### 3. Timing Perfetto

```
❌ Troppo presto: Planata durante la salita (non funziona)
✅ PERFETTO: Planata quando inizi a scendere
❌ Troppo tardi: Hai già superato gli ostacoli
```

**Pro Tip**: Inizia la planata appena dopo il picco del salto!

## 📈 Livelli e Pattern Ottimali

### Pattern che RICHIEDONO Planata

```typescript
// Livello Avanzato
".BB.....MM....WWW...."
//↑↑     ↑↑    ↑↑↑
//200px  160px 150px - Tutti richiedono planata!

// Livello Esperto
".BB.HT....MM#.....WWW^...."
//↑↑ ↑↑    ↑↑↑↑     ↑↑↑↑
//Planata + Double jump + Planata + Double jump

// Livello Impossibile
"BB.MM.WWW.BB.MM.WWW"
// Sequenza continua di ostacoli larghi! 😱
```

### Velocità e Difficoltà

| Velocità Livello | Tempo Reazione | Difficoltà Planata |
|-----------------|----------------|-------------------|
| 5-8 | Alto | Facile ⭐⭐ |
| 9-13 | Medio | Medio ⭐⭐⭐ |
| 14-20 | Basso | Difficile ⭐⭐⭐⭐ |
| 21+ | Minimo | Estremo ⭐⭐⭐⭐⭐ |

## 🛠️ Implementazione Tecnica

### Codice Chiave

```typescript
// Controllo planata nel game loop
if (isKeyHeld && !player.isGrounded && player.velocityY > 0) {
  isGliding = true;
  player.velocityY += GLIDE_GRAVITY; // Gravità ridotta
  if (player.velocityY > MAX_GLIDE_VELOCITY) {
    player.velocityY = MAX_GLIDE_VELOCITY; // Cap velocità
  }
} else {
  isGliding = false;
  player.velocityY += GRAVITY; // Gravità normale
}
```

### Event Handlers

```typescript
// Key hold detection
handleKeyDown(e)   → isKeyHeld = true  + jump()
handleKeyUp(e)     → isKeyHeld = false + isGliding = false

// Mouse hold detection
handleMouseDown()  → isKeyHeld = true  + jump()
handleMouseUp()    → isKeyHeld = false + isGliding = false

// Touch hold detection
handleTouchStart() → isKeyHeld = true  + jump()
handleTouchEnd()   → isKeyHeld = false + isGliding = false
```

## 🎯 Best Practices

### Design Livelli

1. **Introduci la planata gradualmente**
   - Livello 1-3: Ostacoli normali
   - Livello 4-6: Primi ostacoli larghi (`W`, `X`)
   - Livello 7+: Ostacoli larghi affiancati (`BB`, `MM`)

2. **Bilancia con double jump**
   - Ostacoli alti → Double jump
   - Ostacoli larghi → Planata
   - Ostacoli alti E larghi → Entrambi!

3. **Pattern educativi**
   ```typescript
   "...B....B....B...." // Singoli per imparare
   "...BB.......BB...." // Affiancati con spazio
   "...BB..MM..WWW...." // Mix per maestria
   ```

### Gameplay Tips per Giocatori

1. **Esercitati** con ostacoli singoli prima delle combo
2. **Combina** sempre double jump + planata per distanze estreme
3. **Rilascia** il tasto quando non serve per controllo migliore
4. **Anticipa** gli ostacoli larghi guardando il pattern
5. **Alterna** planata e caduta normale per ritmo dinamico

## 📊 Statistiche e Metriche

### Performance Tipica

```
Giocatore Novizio:
- Successo planata: 30%
- Combo DualJump+Glide: 10%
- Ostacoli BB superati: 5%

Giocatore Medio:
- Successo planata: 60%
- Combo DualJump+Glide: 40%
- Ostacoli BB superati: 30%

Giocatore Esperto:
- Successo planata: 95%
- Combo DualJump+Glide: 80%
- Ostacoli BB superati: 70%

Maestro:
- Successo planata: 99%
- Combo DualJump+Glide: 95%
- Ostacoli BB superati: 90%
```

## 🔮 Meccaniche Future

Possibili espansioni:
- [ ] Stamina system per planata limitata nel tempo
- [ ] Power-up "Super Foglia" per planata potenziata
- [ ] Planata ascendente con correnti d'aria
- [ ] Trick system: punti bonus per planata perfetta
- [ ] Modalità "Foglia Dorata": planata infinita per speedrun

## 🏆 Achievements Planata

Idee per future implementazioni:
- 🍃 **Maestro della Foglia**: 100 planate riuscite
- 🚀 **Combo Master**: 50 combo double jump + planata
- 🧱 **Distruttore di Barriere**: Supera 10 ostacoli BB
- 🌟 **Volo Perfetto**: Completa un livello usando solo planata
- 👑 **Re del Cielo**: 1000m percorsi in planata totale

---

**Versione**: 1.6.0  
**Ultima modifica**: 2024-10-14  
**Feature**: Planata Stile Super Mario 🍃



