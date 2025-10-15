# ⚙️ Configurazione Fisica di Gioco

## 🎯 Panoramica

Questo documento spiega tutti i parametri fisici del gioco e come modificarli per bilanciamento e gameplay.

## 📍 Posizione

File: `components/GameCanvas.tsx`  
Linee: 14-19

## ⚡ Parametri Principali

### Gravità

```typescript
const GRAVITY = 0.8;
```

**Cosa controlla**: Accelerazione verso il basso del player durante la caduta

**Valori consigliati**:
- `0.5` - Gravità lunare (molto leggera) 🌙
- `0.8` - **Default** (bilanciato) ⚖️
- `1.2` - Gravità pesante (difficile) ⚡
- `1.5+` - Gravità estrema (molto difficile) 💀

**Effetto**:
- ⬆️ Aumenta = Caduta più veloce, salti più corti
- ⬇️ Diminuisce = Caduta più lenta, più tempo in aria

---

### Forza Salto Normale

```typescript
const JUMP_FORCE = -15;
```

**Cosa controlla**: Velocità iniziale verso l'alto del primo salto

**Valori consigliati**:
- `-12` - Salto basso (difficile) 
- `-15` - **Default** (bilanciato) ⚖️
- `-18` - Salto alto (facile)
- `-20+` - Salto molto alto (super facile)

**Effetto**:
- ⬆️ Aumenta (più negativo) = Salti più alti
- ⬇️ Diminuisce (meno negativo) = Salti più bassi

**Note**: Valori negativi perché l'asse Y è verso il basso!

---

### Forza Double Jump

```typescript
const DOUBLE_JUMP_FORCE = -18;
```

**Cosa controlla**: Velocità iniziale verso l'alto del secondo salto (double jump)

**Valori consigliati**:
- `-16` - Double jump debole
- `-18` - **Default** (più potente del normale) ⚖️
- `-20` - Double jump forte
- `-25+` - Double jump super potente 🚀

**Bilanciamento**:
```
DOUBLE_JUMP_FORCE dovrebbe essere > JUMP_FORCE
Differenza tipica: 15-20% più potente
```

---

### Gravità Planata 🍃

```typescript
const GLIDE_GRAVITY = 0.2;
```

**Cosa controlla**: Accelerazione verso il basso durante la planata

**Valori consigliati**:
- `0.1` - Planata molto lenta (quasi sospeso)
- `0.2` - **Default** (bilanciato) ⚖️
- `0.3` - Planata più veloce
- `0.5+` - Planata debole (poco effetto)

**Effetto**:
- ⬇️ Diminuisce = Planata più efficace, più tempo in aria
- ⬆️ Aumenta = Planata meno efficace

**Rapporto con gravità normale**:
```
GLIDE_GRAVITY = GRAVITY × 0.25  (75% riduzione)
```

---

### Velocità Massima Planata 🍃

```typescript
const MAX_GLIDE_VELOCITY = 2;
```

**Cosa controlla**: Velocità massima di caduta durante la planata

**Valori consigliati**:
- `1` - Planata molto lenta (super efficace)
- `2` - **Default** (bilanciato) ⚖️
- `3` - Planata veloce (meno efficace)
- `5+` - Planata debole

**Effetto**:
- ⬇️ Diminuisce = Scendi più lentamente
- ⬆️ Aumenta = Scendi più velocemente

**Note**: Senza planata, la velocità può superare 20 px/frame!

---

## 🎮 Scenari di Bilanciamento

### Gioco Più Facile

```typescript
const GRAVITY = 0.6;              // -25% gravità
const JUMP_FORCE = -18;           // +20% forza salto
const DOUBLE_JUMP_FORCE = -22;    // +22% forza double jump
const GLIDE_GRAVITY = 0.15;       // -25% gravità planata
const MAX_GLIDE_VELOCITY = 1.5;   // -25% velocità max
```

**Risultato**: Più tempo in aria, salti più alti, planata più efficace

---

### Gioco Più Difficile

```typescript
const GRAVITY = 1.0;              // +25% gravità
const JUMP_FORCE = -13;           // -13% forza salto
const DOUBLE_JUMP_FORCE = -16;    // -11% forza double jump
const GLIDE_GRAVITY = 0.3;        // +50% gravità planata
const MAX_GLIDE_VELOCITY = 3;     // +50% velocità max
```

**Risultato**: Meno tempo in aria, salti più bassi, planata meno efficace

---

### Modalità "Super Mario"

```typescript
const GRAVITY = 0.5;              // Gravità leggera
const JUMP_FORCE = -16;           // Salti alti
const DOUBLE_JUMP_FORCE = -20;    // Double jump potente
const GLIDE_GRAVITY = 0.1;        // Planata super efficace
const MAX_GLIDE_VELOCITY = 1;     // Scendi lentissimo
```

**Risultato**: Sensazione di controllo come Super Mario!

---

### Modalità "Flappy Bird"

```typescript
const GRAVITY = 1.5;              // Gravità forte
const JUMP_FORCE = -20;           // Salti esplosivi
const DOUBLE_JUMP_FORCE = -23;    // Double jump forte
const GLIDE_GRAVITY = 0.4;        // Planata veloce
const MAX_GLIDE_VELOCITY = 4;     // Scendi veloce
```

**Risultato**: Movimenti rapidi e frenetici!

---

## 📊 Calcoli Utili

### Altezza Massima Salto

```
Altezza = (JUMP_FORCE²) / (2 × GRAVITY)

Con default:
Altezza = (15²) / (2 × 0.8) = 140.625 pixels
```

### Tempo in Aria

```
Tempo = 2 × |JUMP_FORCE| / GRAVITY

Con default:
Tempo = 2 × 15 / 0.8 = 37.5 frames (~0.625 secondi a 60fps)
```

### Distanza Orizzontale (a velocità livello 10 = 13 px/frame)

```
Distanza = Velocità_Livello × Tempo_in_Aria

Con default:
Distanza = 13 × 37.5 = 487.5 pixels
```

### Tempo Planata (caduta da 100px)

```
Con gravità normale (0.8):
  ~1.5 secondi

Con planata (0.2):
  ~5 secondi
  
Rapporto: 3.3x più tempo! 🍃
```

---

## 🔧 Come Modificare

### 1. Apri il file

```bash
code components/GameCanvas.tsx
```

### 2. Trova le costanti (linee 14-19)

```typescript
const GRAVITY = 0.8;
const JUMP_FORCE = -15;
const DOUBLE_JUMP_FORCE = -18;
const GLIDE_GRAVITY = 0.2;
const MAX_GLIDE_VELOCITY = 2;
```

### 3. Modifica i valori

```typescript
const GRAVITY = 1.0;  // Tuo nuovo valore
```

### 4. Salva e testa

```bash
npm run dev
```

### 5. Testa in gioco

- Prova diversi livelli
- Testa double jump
- Testa planata
- Verifica ostacoli alti (H, T, S)
- Verifica ostacoli larghi (B, M, W)

---

## ⚠️ Attenzioni

### Combinazioni Non Raccomandate

❌ **Gravità troppo bassa + Salti troppo alti**
```typescript
const GRAVITY = 0.3;
const JUMP_FORCE = -25;
// Risultato: Player vola via dallo schermo!
```

❌ **Gravità troppo alta + Salti troppo bassi**
```typescript
const GRAVITY = 2.0;
const JUMP_FORCE = -10;
// Risultato: Impossibile saltare ostacoli medi!
```

❌ **Planata più veloce della gravità normale**
```typescript
const GRAVITY = 0.5;
const GLIDE_GRAVITY = 0.8;
// Risultato: Planata non ha effetto!
```

### Validazioni Consigliate

✅ **GLIDE_GRAVITY < GRAVITY** (sempre!)
✅ **DOUBLE_JUMP_FORCE > JUMP_FORCE** (circa 15-20%)
✅ **MAX_GLIDE_VELOCITY < 5** (altrimenti troppo veloce)
✅ **GRAVITY × JUMP_FORCE² > 100** (salti sufficienti per ostacoli)

---

## 🎯 Test di Bilanciamento

### Checklist

Dopo ogni modifica, testa:

- [ ] Salto normale supera ostacolo basso (`#` = 40px)
- [ ] Salto normale supera ostacolo medio (`*` = 60px)
- [ ] Double jump supera ostacolo alto (`^` = 80px)
- [ ] Double jump supera ostacolo molto alto (`T` = 90px)
- [ ] Double jump può superare ostacolo enorme (`H` = 100px)
- [ ] Planata attraversa ostacolo largo (`W` = 50px)
- [ ] Planata attraversa doppia barriera (`BB` = 200px)
- [ ] Combo double jump + planata supera `HT` + `BB`

### Metriche Target

```
Salto normale:
  Altezza: 80-100px
  Tempo aria: 30-40 frames
  
Double jump:
  Altezza: 100-120px
  Tempo aria: 40-50 frames
  
Planata:
  Velocità caduta: 1-3 px/frame
  Distanza coperta: 400-600px
```

---

## 📚 Riferimenti

- `GameCanvas.tsx`: Implementazione fisica
- `GLIDE_MECHANICS.md`: Dettagli meccanica planata
- `SUPER_JUMP_CONFIG.md`: Dettagli double jump
- `config/levels.ts`: Altezze ostacoli e velocità livelli

---

**Versione**: 1.6.0  
**Ultima modifica**: 2024-10-14  
**Parametri attuali**: Bilanciati per gameplay medio



