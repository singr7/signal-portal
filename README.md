# Signal AI Portal

An AI intelligence digest portal — curated weekly signal from the world of AI. Issue #01: March 18, 2026.

## Overview

Signal is a Next.js 16 App Router portal featuring:

- **Digest** — 7 curated sections, 35+ stories, quotes slider, filter chips, and per-section feedback
- **World Map** — AI maturity index for 11 countries with ethics + dimension ratings
- **Likes Wall** — community-ranked top stories from the issue
- **Quiz** — 5-question knowledge test grounded in issue content
- **Ask AI** — Claude-powered chat assistant with full issue knowledge (falls back to local KB when no API key)
- **Newsletter** — subscription form with past issues archive
- **Kids & Teens** — simplified issue summaries + age-appropriate quiz

**Stack:** Next.js 16.2 · TypeScript · Tailwind CSS v4 · Zustand · Vercel Analytics

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Enable the AI chat

1. Copy `.env.local` (already included with a placeholder value)
2. Replace `your_key_here` with your real Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Restart the dev server — the `/chat` route will now call Claude instead of the local knowledge base.

---

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit — Signal AI Portal v1"
git remote add origin https://github.com/YOUR_USERNAME/signal-portal.git
git push -u origin main
```

### 2. Import project in Vercel

Go to [vercel.com/new](https://vercel.com/new) → Import Git Repository → select `signal-portal`.

Vercel will auto-detect Next.js. The `vercel.json` config is already included.

### 3. Add the API key in Vercel

1. Open your project in the Vercel dashboard
2. Go to **Settings → Environment Variables**
3. Add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your Anthropic API key (`sk-ant-...`)
   - **Environment:** Production, Preview, Development ✓
4. Click **Save**
5. Redeploy (Deployments → ⋯ → Redeploy)

### 4. Connect a custom domain

1. Go to **Settings → Domains**
2. Enter your domain (e.g. `signal.yourdomain.com`) → **Add**
3. Copy the **2 DNS records** Vercel shows you:
   - An `A` record (or `CNAME` for subdomains) pointing to Vercel's IP/hostname
   - A `TXT` record for domain verification
4. Add both records in your domain registrar's DNS settings
5. Wait for propagation (usually 5–30 minutes) — Vercel will auto-issue an SSL certificate

---

## Phase Roadmap

| Phase | Feature |
|-------|---------|
| **1 — Current** | Static digest, all 7 pages, AI chat with local KB fallback |
| **2 — Live Feeds** | RSS/API ingestion for real-time story updates; auto-populate SECTIONS from scraped feed |
| **3 — Supabase Auth** | User accounts, saved stories, personalised feed, newsletter subscription persistence via Supabase |
| **4 — Newsletter Delivery** | Scheduled issue generation + Resend/Postmark delivery; admin dashboard for issue curation |
