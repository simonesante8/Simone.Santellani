# Deployment Guide

---

## Opzione A — GitHub Pages (solo frontend, gratuito)

Il sito viene costruito automaticamente e pubblicato su GitHub Pages ad ogni `git push`.

### Passo 1 — Crea il repository GitHub

```bash
git remote add origin https://github.com/TUO_USERNAME/TUO_REPO.git
git push -u origin main
```

### Passo 2 — Abilita GitHub Pages

1. Vai su **GitHub → Settings → Pages**
2. In **Source** seleziona: `GitHub Actions`
3. Salva

### Passo 3 — Deploy automatico

Al primo push il workflow (`.github/workflows/deploy.yml`) si avvia automaticamente:
- Installa le dipendenze
- Esegue il build Vite
- Pubblica il risultato su GitHub Pages

Il sito sarà disponibile su: `https://TUO_USERNAME.github.io/TUO_REPO/`

> **Nota:** con GitHub Pages il form di contatto non funziona (richiede un backend).
> Usa Vercel (Opzione B) per avere il form di contatto attivo.

### Come funziona l'`index.html`

L'`index.html` non va inserito manualmente nella root del progetto — viene **generato** dal build e caricato automaticamente su GitHub Pages dalla GitHub Action. È il file `artifacts/landing/dist/public/index.html` prodotto da Vite.

---

## Opzione B — Vercel (frontend + backend, consigliato)

Con Vercel il form di contatto funziona perché usa le Serverless Functions.

### Passo 1 — Database

1. Crea un database gratuito su [neon.tech](https://neon.tech)
2. Esegui il contenuto di `db-setup.sql` nel query editor per creare la tabella

### Passo 2 — Push su GitHub

```bash
git remote add origin https://github.com/TUO_USERNAME/TUO_REPO.git
git push -u origin main
```

### Passo 3 — Importa su Vercel

1. Vai su [vercel.com](https://vercel.com) → **Add New Project**
2. Importa il repository GitHub
3. Aggiungi la variabile d'ambiente `DATABASE_URL` con la connection string di Neon
4. Clicca **Deploy**

| Componente | Come viene servito |
|------------|--------------------|
| Frontend (React/Vite) | Vercel CDN — build statica |
| `POST /api/contact` | Vercel Serverless Function |
| `GET /api/healthz` | Vercel Serverless Function |
| Database | PostgreSQL cloud via `DATABASE_URL` |

---

## Variabili d'ambiente richieste

Vedi `.env.example`.
