# Environment Variables Setup

Quando implementi autenticazione, database o servizi esterni, crea un file `.env.local` nella root del progetto con le seguenti variabili:

## Database (Per Leaderboard)

```env
# Vercel Postgres
DATABASE_URL=postgresql://user:password@localhost:5432/endless_game

# O Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_KEY=your-service-key
```

## Autenticazione

### Con NextAuth.js
```env
NEXTAUTH_SECRET=your-random-secret-string-here
NEXTAUTH_URL=http://localhost:3000

# OAuth Providers (opzionale)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_ID=your-github-id
GITHUB_SECRET=your-github-secret
```

### Con Clerk
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
CLERK_SECRET_KEY=sk_test_xxx
```

## Monetizzazione

```env
# Google AdSense
NEXT_PUBLIC_ADSENSE_ID=ca-pub-xxxxxxxxxxxxxxxx

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Generare NEXTAUTH_SECRET

```bash
# Opzione 1: Con Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Opzione 2: Con OpenSSL
openssl rand -base64 32

# Opzione 3: Online
# https://generate-secret.vercel.app/32
```

## Note Importanti

- ❌ NON committare mai il file `.env.local` su Git
- ✅ Il file è già in `.gitignore`
- ✅ In Vercel, aggiungi le variabili nel Dashboard → Settings → Environment Variables
- ✅ Per sviluppo locale, copia e rinomina questo file in `.env.local`

## Esempio Completo `.env.local`

```env
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/endless_game

# Auth
NEXTAUTH_SECRET=abc123xyz789randomstringhere
NEXTAUTH_URL=http://localhost:3000

# Services
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key

# Monetization
NEXT_PUBLIC_ADSENSE_ID=ca-pub-1234567890
```


