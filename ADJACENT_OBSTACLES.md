# 🔗 Sistema Ostacoli Affiancati - Guida Tecnica

## 🎯 Panoramica

Il sistema di ostacoli affiancati permette di creare sequenze di ostacoli **perfettamente attaccati** pixel per pixel, senza alcun gap tra loro.

## 🚀 Come Funziona

### Meccanica Base

Quando scrivi ostacoli consecutivi nel pattern **senza punti** (`.`) tra loro:

```typescript
// Esempio pattern con ostacoli affiancati
"..S#....HT...BB..."
//   ↑↑    ↑↑   ↑↑
//   ||    ||   ||
//   ||    ||   Doppia barriera ATTACCATA
//   ||    Enorme + Molto alto ATTACCATI
//   Super muro + Basso ATTACCATI
```

### Algoritmo di Spawn

1. **Primo ostacolo** del gruppo: spawn normale a `x = canvas.width`
2. **Ostacoli successivi**: spawn a `x = lastObstacle.x + lastObstacle.width`
3. **Spawn ricorsivo**: ogni ostacolo consecutivo chiama immediatamente `spawnObstacle()` per il prossimo
4. **Reset**: quando incontra uno spazio (`.`), il sistema resetta il riferimento

### Codice Chiave

```typescript
// Se abbiamo un riferimento all'ultimo ostacolo, attacca questo ostacolo a quello
if (lastSpawnedObstacle) {
  xPosition = lastSpawnedObstacle.x + lastSpawnedObstacle.width;
}

// Se il prossimo ostacolo è consecutivo, spawna IMMEDIATAMENTE
if (isConsecutive) {
  lastSpawnedObstacle = newObstacle;
  spawnObstacle(); // Chiamata ricorsiva!
}
```

## 📊 Esempi Pratici

### Doppia Barriera
```typescript
pattern: "...BB..."
// Risultato: Barriera di 200px (100 + 100)
// Timing: Spawn simultaneo
// Difficoltà: Estremamente difficile da evitare
```

### Torre Altissima
```typescript
pattern: "..HT.."
// Risultato: 100px + 90px attaccati
// Altezza combinata rende impossibile il salto singolo
// Strategia: DOUBLE JUMP obbligatorio! 🚀
```

### Muro Triplo
```typescript
pattern: ".###."
// Risultato: 90px di larghezza totale (30 + 30 + 30)
// Tutti alla stessa altezza (40px)
// Strategia: Salto lungo
```

### Scala Crescente
```typescript
pattern: "._#=*^T."
// Risultato: 7 ostacoli di altezze crescenti
// Da 25px a 90px
// Larghezza totale: ~230px
// Strategia: Double jump all'ultimo momento
```

### Combinazione Killer
```typescript
pattern: ".S#..HT...W^#...BB."
// 4 gruppi separati di ostacoli affiancati
// Richiede multiple strategie e double jump
```

## 🎮 Design Tips

### 1. **Barriere Larghe**
Usa ostacoli larghi consecutivi per creare muri impossibili:
```typescript
"BBB"  // 300px di larghezza!
"WWW"  // 150px di muri alti
"MMM"  // 240px di ostacoli mega
```

### 2. **Torre Alte**
Combina ostacoli alti per forzare il double jump:
```typescript
"HT"   // 100 + 90 = impossibile con salto singolo
"TT"   // 90 + 90 = torre altissima
"^HT"  // 80 + 100 + 90 = scala verso il cielo
```

### 3. **Variazioni di Altezza**
Crea pattern visivamente interessanti:
```typescript
"#^#"  // Alto-Basso-Alto
"_T_"  // Basso-Alto-Basso
"#=*^" // Crescendo progressivo
```

### 4. **Mix Strategico**
Combina larghezza e altezza:
```typescript
"S#"   // Super muro (70px largo) + basso attaccato
"WH"   // Muro largo + enorme altezza
"BT"   // Barriera larghissima + molto alto
```

## ⚠️ Considerazioni Tecniche

### Performance
- Lo spawn ricorsivo è istantaneo e non impatta le performance
- Massimo teorico: lunghezza del pattern (limitato solo dalla memoria)
- In pratica: catene di 10-15 ostacoli sono gestibili

### Bilanciamento
- **2 ostacoli**: Facile/Medio
- **3 ostacoli**: Medio/Difficile
- **4+ ostacoli**: Molto difficile
- **Ostacoli larghi**: Aumentano drasticamente la difficoltà

### Distanza tra Gruppi
Usa punti (`.`) per dare respiro al giocatore:
```typescript
// TROPPO DIFFICILE
"S#HT^W"

// BILANCIATO
"S#....HT....^W"

// FACILE
"S#........HT........^W"
```

## 🎯 Pattern Template

### Livello Facile
```typescript
pattern: "..._#......_#......#=......"
// Coppie semplici con molto spazio
```

### Livello Medio
```typescript
pattern: "..#=...#*...|^....#=*....."
// Coppie/triple medie con spazi moderati
```

### Livello Difficile
```typescript
pattern: ".#=*...|^T...W^#...#=*|..."
// Triple/quadruple complesse
```

### Livello Esperto
```typescript
pattern: ".S#..HT..W^#..BB...#=*^T."
// Multiple combinazioni killer
```

### Livello Impossibile
```typescript
pattern: "HT.S#W.BB###.^TH|._=*^THW."
// Caos totale! 🔥
```

## 📝 Best Practices

1. **Testa sempre** i pattern in gioco prima di finalizzarli
2. **Bilancia difficoltà** con spazi tra gruppi di ostacoli
3. **Varia altezze** per mantenere interesse visivo
4. **Usa double jump** come meccanica chiave per ostacoli alti
5. **Considera la velocità** del livello quando progetti pattern
6. **Alterna gruppi** facili e difficili per ritmo dinamico

## 🚀 Implementazione Futura

Possibili espansioni:
- [ ] Ostacoli che si muovono verticalmente
- [ ] Ostacoli multipiano (alti e bassi simultanei)
- [ ] Pattern random generati dinamicamente
- [ ] Editor visuale per pattern
- [ ] Validatore di difficoltà automatico

---

**Versione**: 1.5.0  
**Ultima modifica**: 2024-10-14  
**Feature**: Ostacoli Perfettamente Affiancati



