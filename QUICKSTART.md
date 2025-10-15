# 🚀 Quick Start Guide

## Inizia in 3 Step

### 1️⃣ Installa le Dipendenze

```bash
npm install
```

### 2️⃣ Avvia il Server di Sviluppo

```bash
npm run dev
```

### 3️⃣ Apri il Browser

Vai su: **http://localhost:3000**

---

## 🎮 Prova il Gioco

1. **Seleziona un livello** dal menu principale
2. **Clicca o premi SPAZIO** per saltare
3. **Clicca/premi di nuovo in aria** per DOUBLE JUMP 🚀 (più alto!)
4. **Tieni premuto SPAZIO/Click/Touch** mentre scendi per PLANARE 🍃 (supera ostacoli larghi!)
5. **Evita gli ostacoli** e raggiungi il traguardo per completare il livello! 🏁
6. **Premi ESC** per mettere in pausa (lo stato viene salvato!)

---

## 📱 Test su Mobile

### Opzione 1: Tunnel con ngrok

```bash
# Installa ngrok
npm install -g ngrok

# In un terminale, avvia Next.js
npm run dev

# In un altro terminale, avvia ngrok
ngrok http 3000

# Usa l'URL fornito per testare su mobile
```

### Opzione 2: Network Locale

```bash
# Avvia con hostname
npm run dev -- -H 0.0.0.0

# Trova il tuo IP locale
# Mac/Linux: ifconfig | grep "inet "
# Windows: ipconfig

# Apri da mobile: http://YOUR_IP:3000
```

---

## ⚡ Comandi Utili

```bash
# Sviluppo
npm run dev

# Build di produzione
npm run build

# Avvia build di produzione
npm start

# Lint del codice
npm run lint
```

---

## 🎨 Personalizzazione Rapida

### Cambia Colori del Tema

Modifica `tailwind.config.ts`:

```typescript
colors: {
  primary: "#TUO_COLORE",      // Colore principale
  secondary: "#TUO_COLORE",    // Colore secondario
  accent: "#TUO_COLORE",       // Colore accento
}
```

### Aggiungi un Livello

In `config/levels.ts`, aggiungi:

```typescript
{
  id: 11,
  name: "Il Tuo Livello",
  speed: 14,
  environment: "city",
  // Pattern con ostacoli affiancati (senza spazi = attaccati!)
  pattern: "#.#.#.#.#..HT..###..W^#.......",
  //                     ↑↑  ↑↑↑  ↑↑↑
  //                     Attaccati! ZERO gap!
  description: "Descrizione del livello",
  unlocked: false,
}
```

**💡 Pro Tip**: Scrivi ostacoli consecutivi **senza punti** per attaccarli perfettamente!
- `"HT"` = Enorme + Alto attaccati
- `"###"` = Triplo basso attaccato
- Vedi `ADJACENT_OBSTACLES.md` per esempi avanzati!

### Modifica la Fisica

In `components/GameCanvas.tsx`:

```typescript
const GRAVITY = 0.8;        // ⬇️ Aumenta per più gravità
const JUMP_FORCE = -15;     // ⬆️ Aumenta per salti più alti
```

---

## 🐛 Problemi Comuni

### Il gioco non parte

```bash
# Pulisci e reinstalla
rm -rf node_modules .next
npm install
npm run dev
```

### Porta 3000 già in uso

```bash
# Usa una porta diversa
npm run dev -- -p 3001
```

### TypeScript errors

```bash
# Rigenera i tipi
rm -rf .next
npm run dev
```

---

## 🚀 Deploy Veloce su Vercel

```bash
# Installa Vercel CLI
npm install -g vercel

# Deploy
vercel

# Segui le istruzioni
```

O usa GitHub:
1. Push su GitHub
2. Importa su Vercel.com
3. Deploy automatico! ✅

---

## 📚 Prossimi Step

1. ✅ **Gioca e testa** tutti i livelli
2. 🎨 **Personalizza** colori e grafica
3. 🆕 **Aggiungi livelli** personalizzati
4. 💰 **Integra AdSense** per monetizzazione
5. 👤 **Implementa autenticazione** per leaderboard
6. 🚀 **Deploy su Vercel**

---

## 💡 Suggerimenti

- **Desktop**: Usa SPAZIO per controllo preciso
- **Mobile**: Testa su vari dispositivi
- **Personalizza**: Il codice è ben commentato e modulare
- **Monetizza**: Inizia con AdSense dopo l'approvazione
- **Scala**: Aggiungi DB quando hai utenti attivi

---

**Divertiti! 🎮**

Hai domande? Leggi il [README.md](README.md) completo o [DEPLOY.md](DEPLOY.md) per il deployment.

