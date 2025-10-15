# 📐 Tabella Completa Dimensioni Ostacoli

## Tutti gli Ostacoli Disponibili (13 Tipi)

### 📊 Tabella Completa

| Simbolo | Nome | Altezza | Larghezza | Area | Difficoltà | Note |
|---------|------|---------|-----------|------|------------|------|
| `.` | Vuoto | 0px | 0px | 0 | - | Nessun ostacolo |
| `_` | Molto Basso | 25px | 30px | 750 | ⭐ | Super facile |
| `#` | Basso | 40px | 30px | 1,200 | ⭐⭐ | Standard |
| `=` | Medio-Basso | 50px | 32px | 1,600 | ⭐⭐ | - |
| `*` | Medio | 60px | 35px | 2,100 | ⭐⭐⭐ | - |
| `\|` | Medio-Alto | 70px | 30px | 2,100 | ⭐⭐⭐ | Stretto ma alto |
| `^` | Alto | 80px | 35px | 2,800 | ⭐⭐⭐⭐ | - |
| `T` | Molto Alto | 90px | 38px | 3,420 | ⭐⭐⭐⭐⭐ | - |
| `H` | Enorme | **100px** | 40px | 4,000 | 🚀 | **DOUBLE JUMP!** |
| `W` | Muro | 85px | **50px** | 4,250 | ⭐⭐⭐⭐⭐ | Largo |
| `X` | Doppio | 50px | **60px** | 3,000 | ⭐⭐⭐⭐ | Molto largo |
| `M` | Mega | 70px | **80px** | 5,600 | 🧱🧱 | Extra largo! |
| `B` | Barriera | 60px | **100px** | 6,000 | 🧱🧱🧱 | **LARGHISSIMO!** |
| `S` | Super Muro | 90px | **70px** | 6,300 | 🚀🧱 | Alto E largo! |

## 📈 Visualizzazione Dimensioni

### Per Altezza (dal più basso al più alto)

```
_  ███░░░░░░░░░░  25px   Molto basso
#  ██████░░░░░░░  40px   Basso
=  ████████░░░░░  50px   Medio-basso
X  ████████░░░░░  50px   Doppio (largo!)
*  ██████████░░░  60px   Medio
B  ██████████░░░  60px   Barriera (larghissimo!)
|  ███████████░░  70px   Medio-alto
M  ███████████░░  70px   Mega (extra largo!)
^  ████████████░  80px   Alto
W  █████████████  85px   Muro (largo)
T  ██████████████  90px   Molto alto
S  ██████████████  90px   Super muro (alto E largo!)
H  ███████████████ 100px  Enorme (double jump!)
```

### Per Larghezza (dal più stretto al più largo)

```
|  ████████████  30px   Medio-alto (più stretto)
_  █████████████  30px   Molto basso
#  █████████████  30px   Basso
=  ██████████████  32px   Medio-basso
*  ███████████████ 35px   Medio
^  ███████████████ 35px   Alto
T  ████████████████ 38px   Molto alto
H  █████████████████ 40px   Enorme
W  ████████████████████ 50px   Muro
X  ██████████████████████ 60px   Doppio
S  ██████████████████████████ 70px   Super muro
M  ████████████████████████████████ 80px   Mega
B  ████████████████████████████████████████ 100px  Barriera (record!)
```

## 🎯 Quando Usare Ogni Tipo

### 🟢 Ostacoli Stretti (30-40px)
**Perfetti per**: Ritmo veloce, sequenze rapide
```
Usa: _, #, =, |, *, ^, H
```

### 🟡 Ostacoli Medi (50-60px)
**Perfetti per**: Mix di difficoltà, varietà
```
Usa: W, X, B
```

### 🔴 Ostacoli Larghi (70-100px)
**Perfetti per**: Sfide estreme, forzare il double jump
```
Usa: S, M, B
```

## 🎮 Combinazioni Strategiche

### Per Altezza
```
Pattern facile (bassi):     ...._...#...=......
Pattern medio (medi):       ...*...|...*...#...
Pattern difficile (alti):   ..^...T...^...H....
```

### Per Larghezza
```
Pattern facile (stretti):   ...#...|...#...^...
Pattern medio (medi):       ..W...X...W...X....
Pattern difficile (larghi): .M...B...S...M.....
```

### Combo Devastanti
```
Pattern "Impossibile":      S.B.S.H.M.B.H.S....
                            ↑ ↑ ↑ ↑ ↑ ↑ ↑ ↑
                            Alto, largo, enorme!
```

## 📊 Statistiche per Categoria

### Ostacoli Standard (larghezza 30-40px)
- `_` `#` `=` `*` `|` `^` `T` `H`
- **8 tipi** - 61% del totale
- Ideali per gameplay veloce e preciso

### Ostacoli Larghi (larghezza 50-100px)  
- `W` `X` `M` `B` `S`
- **5 tipi** - 38% del totale
- Ideali per sfide e ostacoli "wall"

## 🎨 Suggerimenti Design

### ✅ FARE

1. **Mix intelligente**
   ```
   Buono: ".#..W...#...|...B...#........"
          Mix di stretti e larghi
   ```

2. **Progressione logica**
   ```
   Livello 1: "_#=..."   (bassi e stretti)
   Livello 5: "*|^W..."  (medi e alcuni larghi)
   Livello 10: "THSMB.." (alti e larghi)
   ```

3. **Pause strategiche**
   ```
   Dopo ostacolo largo: "..M.......#.."
                           ↑       ↑
                        Largo   Pausa per recuperare
   ```

### ❌ EVITARE

1. **Troppi larghi consecutivi**
   ```
   Male: "BMSMBMSBM" (impossibile!)
   ```

2. **Nessuna varietà**
   ```
   Male: "WWWWWWWWW" (noioso)
   ```

3. **Ostacoli larghi troppo vicini**
   ```
   Male: "BMB" (nessuno spazio tra)
   ```

## 🎯 Pattern Template Pronti

### Facile (solo stretti)
```typescript
pattern: "..._...#...=..._...#...=..._....#..."
```

### Medio (mix)
```typescript
pattern: "..#..=..*..|..W...#..X...*..#......"
```

### Difficile (con larghi)
```typescript
pattern: ".^.W.T..M..^.|.W..T...M..^.S......."
```

### Estremo (larghi + alti)
```typescript
pattern: "S.M.B.H.T.S.M.B.H.S.M.B............"
```

### Impossibile (tutti larghi!)
```typescript
pattern: "B.S.M.B.S.M.B.S.M.B.S.M.B.........."
```

## 💡 Pro Tips

1. **Ostacoli larghi = meno frequenti**
   - `B` (100px) dovrebbe apparire raramente
   - Usa molti `.` prima e dopo

2. **Combina altezza + larghezza**
   - `S` (alto E largo) = molto difficile
   - `H` (altissimo ma stretto) = richiede double jump ma meno frustante

3. **Bilanciamento**
   ```
   Se usi 'B' o 'M', dai almeno 5-7 spazi vuoti dopo:
   ".....M.......#..." ← Buono
   ".M.#." ← Troppo difficile
   ```

4. **Testing**
   - Se un pattern sembra impossibile, probabilmente lo è
   - Giocalo tu stesso prima di pubblicarlo!

---

**Con 13 tipi di ostacoli hai infinite possibilità di design! 🎨🎮**



