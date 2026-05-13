# Deployment Guide — Vercel via GitHub

## Prerequisites
- Account GitHub
- Account Vercel (gratuito su vercel.com)
- Database PostgreSQL cloud (consigliato: [Neon](https://neon.tech) — piano gratuito)

---

## Passo 1 — Database

1. Crea un database su [Neon](https://neon.tech) (o Supabase / Railway)
2. Copia la **connection string** (`postgresql://...`)
3. Esegui il file `db-setup.sql` nel query editor del tuo database per creare la tabella dei lead

---

## Passo 2 — GitHub

1. Crea un repository GitHub (privato o pubblico)
2. Esegui questi comandi dalla tua macchina locale (o da Replit Shell):

```bash
git remote add origin https://github.com/TUO_USERNAME/TUO_REPO.git
git push -u origin main
```

---

## Passo 3 — Vercel

1. Vai su [vercel.com](https://vercel.com) → **Add New Project**
2. Importa il repository GitHub
3. Vercel rileverà automaticamente il file `vercel.json` — **non cambiare nulla**
4. Nella sezione **Environment Variables**, aggiungi:

| Nome | Valore |
|------|--------|
| `DATABASE_URL` | La connection string del tuo database (es. `postgresql://...`) |

5. Clicca **Deploy**

---

## Come funziona

| Componente | Come viene servito |
|------------|--------------------|
| Frontend (React/Vite) | Vercel CDN — build statica |
| `POST /api/contact` | Vercel Serverless Function (`api/contact.ts`) |
| `GET /api/healthz` | Vercel Serverless Function (`api/healthz.ts`) |
| Database | PostgreSQL cloud via `DATABASE_URL` |

---

## Deploy automatico

Ogni `git push` sul branch `main` trigghera automaticamente un nuovo deploy su Vercel.

---

## Variabili d'ambiente richieste

Vedi `.env.example` per l'elenco completo.
