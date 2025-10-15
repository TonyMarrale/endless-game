# 🎯 Guida Completa ai Pattern degli Ostacoli

## 📋 Sistema di Simboli

Il gioco usa un sistema di pattern basato su simboli per definire gli ostacoli. Ogni simbolo rappresenta un tipo di ostacolo con altezza e larghezza specifiche.

## 🏃 Ostacoli Disponibili

### 🟢 OSTACOLI BASSI (Facili da saltare)

| Simbolo | Nome | Altezza | Larghezza | Difficoltà | Note |
|---------|------|---------|-----------|------------|------|
| `.` | Vuoto | 0px | 0px | - | Nessun ostacolo |
| `_` | Molto Basso | 25px | 30px | ⭐ | Super facile, perfetto per principianti |
| `#` | Basso | 40px | 30px | ⭐⭐ | Standard facile, salto normale |
| `=` | Medio-Basso | 50px | 32px | ⭐⭐ | Richiede timing base |

### 🟡 OSTACOLI MEDI (Richiedono timing)

| Simbolo | Nome | Altezza | Larghezza | Difficoltà | Note |
|---------|------|---------|-----------|------------|------|
| `*` | Medio | 60px | 35px | ⭐⭐⭐ | Salto standard con buon timing |
| `\|` | Medio-Alto | 70px | 30px | ⭐⭐⭐ | Salto preciso richiesto |

### 🔴 OSTACOLI ALTI (Difficili)

| Simbolo | Nome | Altezza | Larghezza | Difficoltà | Note |
|---------|------|---------|-----------|------------|------|
| `^` | Alto | 80px | 35px | ⭐⭐⭐⭐ | Salto perfetto necessario |
| `T` | Molto Alto | 90px | 38px | ⭐⭐⭐⭐⭐ | Quasi impossibile senza double jump |

### 🟣 OSTACOLI SPECIALI (Estremi)

| Simbolo | Nome | Altezza | Larghezza | Difficoltà | Note |
|---------|------|---------|-----------|------------|------|
| `H` | Enorme | 100px | 40px | 🚀🚀🚀 | **RICHIEDE DOUBLE JUMP!** |
| `W` | Muro Largo | 85px | 50px | ⭐⭐⭐⭐⭐ | Largo, difficile da evitare |
| `X` | Doppio | 50px | 60px | ⭐⭐⭐⭐ | Due ostacoli ravvicinati |

## 🔗 OSTACOLI AFFIANCATI (Nuova Feature!)

### 🚀 Sistema di Combinazione Ostacoli

Puoi mettere ostacoli **uno di fianco all'altro** senza spazi per creare combinazioni devastanti!

#### Meccanica Avanzata
- Scrivi simboli consecutivi **senza punti** tra loro
- Gli ostacoli sono **PERFETTAMENTE ATTACCATI** pixel per pixel
- **ZERO gap**: il secondo inizia esattamente dove finisce il primo
- Spawn ricorsivo istantaneo per catene lunghe
- Perfetto per creare barriere impossibili!

#### 🎯 Esempi di Combinazioni

| Pattern | Descrizione | Difficoltà | Strategia |
|---------|-------------|------------|-----------|
| `"S#"` | Super muro + basso | ⭐⭐⭐⭐ | Double jump sopra il primo |
| `"HT"` | Enorme + molto alto | 🚀🚀🚀 | **RICHIEDE DOUBLE JUMP!** |
| `"W^"` | Muro largo + alto | ⭐⭐⭐⭐⭐ | Salto perfetto |
| `"BB"` | Doppia barriera | 🧱🧱 | 200px! **USA PLANATA** 🍃 |
| `"###"` | Triplo basso | ⭐⭐⭐ | Salto lungo |
| `"T#^"` | Scala crescente | ⭐⭐⭐⭐⭐ | Timing perfetto |
| `"S#..W^"` | Due coppie | 🚀🚀 | Doppio salto su entrambe |
| `"MM"` | Mega largo | 🍃🍃 | 160px! Planata consigliata |
| `"WWW"` | Triplo muro | 🍃🍃🍃 | 150px! Planata obbligatoria! |

#### 💡 Design Tips per Ostacoli Affiancati

1. **Muri Multipli**: `"WWW"` o `"SSS"` = barriere larghissime
2. **Altezze Alternate**: `"#^#"` o `"_T_"` = sfida visiva
3. **Crescendo**: `"#=*^T"` = difficoltà crescente
4. **Doppia Minaccia**: `"H.T"` = due ostacoli alti con poco spazio
5. **Impossibile**: `"HT"` = richiede double jump obbligatorio

#### ⚠️ Pattern Killer
```
"...HT.....S#....BB....W^#...."
```
- Quattro combinazioni consecutive mortali
- Richiede double jump multipli
- Per livelli finali estremi

---

## 🎮 Esempi di Pattern

### Livello Principiante
```
"..._...._...#......#...._....#......"
```
- Molti spazi vuoti (`.`)
- Ostacoli molto bassi (`_`) e bassi (`#`)
- Tempo per reagire

### Livello Intermedio
```
"..#...=..#....#..=...#....#..#...."
```
- Mix di altezze basse (`#`) e medie (`=`)
- Variazione nel pattern
- Richiede adattamento

### Livello Avanzato
```
".#.=..*..#.|..=...*.|..#.|........"
```
- Ostacoli bassi, medi e medio-alti (`#`, `=`, `*`, `|`)
- Sequenze più complesse
- Timing preciso richiesto

### Livello Esperto
```
"#..*.|..^.W..#..^.|...*.|..#......"
```
- Ostacoli alti (`^`) e muri (`W`)
- Double jump diventa utile
- Pattern difficile

### Livello Maestro
```
"^.T.H..|.T.^..H.W.T.^.H............"
```
- Ostacoli enormi (`H`) e molto alti (`T`)
- **Double jump obbligatorio** 🚀
- Solo per i migliori giocatori

### Livello Leggenda
```
"H.T.H.W.T.H.|.T.H.W.H.T.H.........."
```
- Quasi tutti ostacoli estremi
- Double jump richiesto costantemente
- Challenge finale! 👑

## 🛠️ Come Creare Pattern Personalizzati

### 1. Progressione della Difficoltà

Inizia facile e aumenta gradualmente:

```typescript
// Livello 1 - Tutorial
pattern: "...._...._....#......#....#......."

// Livello 2 - Facile
pattern: "..#...#..=....#..#...=....#..#...."

// Livello 3 - Medio
pattern: ".#.=..*..#.*..=..#..*..#.#........"

// Livello 4 - Difficile
pattern: "#.*.|..^..*.|..^..#.|..^.........."

// Livello 5 - Molto Difficile
pattern: "^.T.H..^.T..H.W.T.^.H............."
```

### 2. Bilanciamento

**Regole base**:
- Usa `.` per dare tempo di respirare al giocatore
- Alterna altezze diverse per varietà
- Non mettere troppi ostacoli alti di seguito
- Usa `H` e `T` solo nei livelli finali

**Esempio ben bilanciato**:
```
".#..=...*...|...^....T.....H........."
 ↑   ↑    ↑    ↑    ↑     ↑      ↑
 |   |    |    |    |     |      Respiro
 |   |    |    |    |     Ostacolo enorme
 |   |    |    |    Ostacolo molto alto
 |   |    |    Ostacolo alto
 |   |    Ostacolo medio-alto
 |   Ostacolo medio-basso
 Ostacolo basso
```

### 3. Temi per Ambiente

**Città** (city):
```
"..#...=..#....W..#...=....#..#...."
```
- Ostacoli urbani: barriere (`=`), muri (`W`)

**Natura** (nature):
```
".#..*.|..^..#.|...*..^.|.#........"
```
- Alberi alti (`^`, `|`), rocce (`*`)

**Spazio** (space):
```
"^.T.H..|.T.^..H.T.^.H............."
```
- Strutture enormi, gravità diversa

**Deserto** (desert):
```
"#..*.|..^..*.|..#...^.|..#........"
```
- Cactus di varie altezze

**Cyberpunk** (cyberpunk):
```
"*.^.W..T.|.^..|.T.W..^.|.........."
```
- Grattacieli (`T`, `H`), muri (`W`)

## 📊 Tabella Riferimento Veloce

```
Altezza Ostacoli (dal più basso al più alto):

_  ████░░░░░░░░  25px  ⭐
#  ██████░░░░░░  40px  ⭐⭐
=  ███████░░░░░  50px  ⭐⭐
*  █████████░░░  60px  ⭐⭐⭐
|  ██████████░░  70px  ⭐⭐⭐
^  ███████████░  80px  ⭐⭐⭐⭐
T  ████████████  90px  ⭐⭐⭐⭐⭐
H  █████████████ 100px 🚀 DOUBLE JUMP!
W  ███████████░  85px  ⭐⭐⭐⭐⭐ (largo 50px)
X  █████████░░░  50px  ⭐⭐⭐⭐ (largo 60px)
```

## 🎯 Tips per Design Pattern

### ✅ Fare

- **Varietà**: Mescola diversi tipi di ostacoli
- **Ritmo**: Alterna momenti intensi e pause
- **Progressione**: Aumenta difficoltà gradualmente
- **Double Jump**: Usa `H` e `T` per premiare skill avanzate
- **Spazi**: Usa `.` generosamente per non frustrare

### ❌ Evitare

- Pattern impossibili: `HHHHHH` (troppi ostacoli enormi)
- Nessuna varietà: `######` (noioso)
- Troppo facile per livelli alti: `_._._._` 
- Salti impossibili: Due `H` troppo vicini senza spazio

## 🔧 Test e Iterazione

1. **Crea il pattern**
2. **Giocalo** più volte
3. **Ajusta** basandoti su:
   - È troppo facile/difficile?
   - C'è varietà sufficiente?
   - Il double jump è utile ma non obbligatorio (eccetto livelli finali)?
4. **Bilancia** con la velocità del livello

## 📝 Template Pattern

Usa questo template per creare nuovi livelli:

```typescript
{
  id: X,
  name: "Nome Livello",
  speed: Y,
  environment: "city/nature/space/desert/cyberpunk",
  pattern: "INSERISCI_QUI_IL_PATTERN",
  description: "Descrizione del livello",
  unlocked: false,
}
```

**Pattern suggerito per difficoltà**:
- **Facile** (speed 5-7): `_`, `#`, `=`, `.` abbondanti
- **Medio** (speed 9-13): `#`, `=`, `*`, `|`, `.` moderati
- **Difficile** (speed 15-19): `*`, `|`, `^`, `T`, `.` pochi
- **Estremo** (speed 21-25): `^`, `T`, `H`, `W`, `.` rari

---

**Buon design! Crea pattern sfidanti ma giusti! 🎮🎯**

