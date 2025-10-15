# 🚀 Guida al Deploy su Vercel

## Metodo 1: Deploy Automatico (Consigliato)

### Step 1: Prepara il Repository Git

```bash
# Inizializza git (se non già fatto)
git init

# Aggiungi tutti i file
git add .

# Fai il primo commit
git commit -m "Initial commit: Endless Runner Game"
```

### Step 2: Push su GitHub

```bash
# Crea un nuovo repository su GitHub: https://github.com/new
# Poi esegui:

git remote add origin https://github.com/TUO-USERNAME/endless-game.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy su Vercel

1. Vai su [vercel.com](https://vercel.com)
2. Clicca **"Add New Project"**
3. Importa il tuo repository GitHub
4. Vercel rileverà automaticamente Next.js
5. Clicca **"Deploy"**
6. ✅ Fatto! Il tuo gioco è online!

## Metodo 2: Deploy via CLI

```bash
# Installa Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy in produzione
vercel --prod
```

## Post-Deploy: Configurazioni Importanti

### 1. Dominio Personalizzato (Opzionale)

In Vercel Dashboard:
1. Vai su **Settings → Domains**
2. Aggiungi il tuo dominio
3. Configura i DNS record come indicato

### 2. Environment Variables

Se in futuro aggiungi database o autenticazione:

In Vercel Dashboard → **Settings → Environment Variables**:

```
DATABASE_URL=your_database_connection_string
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=https://your-domain.vercel.app
```

### 3. Analytics (Opzionale)

Vercel include analytics gratuiti:
1. Vai su **Analytics** nel dashboard
2. Abilita **Web Analytics**
3. Monitora visite, performance, ecc.

## Aggiungere Google AdSense

### Step 1: Registrazione AdSense

1. Vai su [google.com/adsense](https://www.google.com/adsense/)
2. Registra il tuo sito
3. Verifica il dominio
4. Attendi approvazione (1-2 giorni)

### Step 2: Ottieni Publisher ID

Una volta approvato:
1. Copia il tuo **Publisher ID** (ca-pub-XXXXXXXXXX)
2. Copia il codice degli ad units

### Step 3: Integra nel Progetto

In `app/layout.tsx`, decommenta e configura:

```tsx
<script 
  async 
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
  crossOrigin="anonymous"
/>
```

In `components/AdBanner.tsx`, configura:

```tsx
<ins 
  className="adsbygoogle"
  style={{ display: 'block' }}
  data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
  data-ad-slot="YOUR_AD_SLOT_ID"
  data-ad-format="auto"
  data-full-width-responsive="true"
/>
```

### Step 4: Redeploy

```bash
git add .
git commit -m "Add AdSense integration"
git push
```

Vercel farà automaticamente il redeploy!

## Aggiungere Database (Per Leaderboard)

### Opzione A: Vercel Postgres

1. Nel Vercel Dashboard, vai su **Storage**
2. Crea un **Postgres Database**
3. Copia le credenziali
4. Aggiungi `DATABASE_URL` nelle environment variables
5. Installa il client:
   ```bash
   npm install @vercel/postgres
   ```
6. Implementa le query in `app/api/leaderboard/route.ts`

### Opzione B: Supabase

1. Crea un progetto su [supabase.com](https://supabase.com)
2. Copia l'URL e la anon key
3. Aggiungi alle environment variables in Vercel:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
   ```
4. Installa il client:
   ```bash
   npm install @supabase/supabase-js
   ```
5. Crea le tabelle nel Supabase Dashboard

Schema esempio:
```sql
-- Tabella utenti
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabella leaderboard
CREATE TABLE leaderboard (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  level_id INTEGER NOT NULL,
  score INTEGER NOT NULL,
  distance INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Index per performance
CREATE INDEX idx_leaderboard_scores ON leaderboard(level_id, score DESC);
```

## Monitoraggio e Performance

### Vercel Analytics (Gratuito)

- Visualizzazioni pagina
- Performance metrics
- Web Vitals (Core Web Vitals)

### Google Analytics (Opzionale)

1. Crea una proprietà GA4
2. Ottieni il Measurement ID (G-XXXXXXXXXX)
3. Aggiungi in `app/layout.tsx`:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

## Ottimizzazioni Post-Deploy

### 1. SEO

In `app/layout.tsx`, personalizza metadata:
```tsx
export const metadata: Metadata = {
  title: "Il Tuo Titolo Personalizzato",
  description: "Descrizione ottimizzata per SEO",
  keywords: ["parole", "chiave", "rilevanti"],
  openGraph: {
    title: "Titolo per social media",
    description: "Descrizione per condivisione",
    images: ["/og-image.png"],
  },
};
```

### 2. Prestazioni

- Abilita **Edge Functions** per velocità globale
- Usa **Image Optimization** di Vercel per immagini
- Abilita **Compression** (già attivo di default)

### 3. Sicurezza

- Abilita **HTTPS** (automatico con Vercel)
- Configura **CORS** se necessario
- Usa **Environment Variables** per secrets

## Troubleshooting Comune

### Build Fallisce

```bash
# Testa il build localmente
npm run build

# Controlla errori TypeScript
npm run lint
```

### Canvas non funziona in produzione

- Assicurati che il codice client sia marcato con `'use client'`
- Controlla la console browser per errori

### LocalStorage non persiste

- In produzione, verifica che i cookie non siano bloccati
- Controlla le impostazioni CORS

## Costi Vercel

- **Hobby Plan**: Gratuito!
  - 100GB bandwidth
  - Unlimited projects
  - Serverless functions
  
- **Pro Plan**: $20/mese
  - 1TB bandwidth
  - Advanced analytics
  - Team collaboration

Per questo progetto, il piano gratuito è più che sufficiente!

## Domande Frequenti

**Q: Quanto tempo ci vuole per il deploy?**
A: 2-5 minuti per il primo deploy, 1-2 minuti per i successivi.

**Q: Posso usare un dominio personalizzato?**
A: Sì! Aggiungi il tuo dominio nelle impostazioni Vercel.

**Q: Come aggiorno il gioco?**
A: Fai push su GitHub, Vercel fa il redeploy automaticamente!

**Q: Posso vedere i log?**
A: Sì, nella sezione "Deployments" → clicca sul deployment → "Logs"

---

**Buon deploy! 🚀**

Se hai problemi, controlla la [documentazione Vercel](https://vercel.com/docs) o apri una issue.


