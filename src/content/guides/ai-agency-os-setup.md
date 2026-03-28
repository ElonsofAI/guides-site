---
title: "AI Agency OS — Complete Setup Guide"
description: "Build your own AI-powered agency operations system with a Telegram bot, automated prospecting pipeline, and client management — from scratch."
pubDate: "2026-03-28"
category: "Free Guide"
image: "/og-agency-os.png"
---

<div class="light-pipe p-6 my-8">

### Stack
- **Runtime:** Node.js v18+
- **Bot interface:** Telegram (via BotFather)
- **AI:** Claude (Anthropic API)
- **Prospecting:** Google Places API (New)
- **Database:** Supabase (PostgreSQL)
- **Editor:** Cursor IDE + Claude Code

**Total setup time: ~35 minutes**

</div>

This is the complete setup guide for the AI Agency OS — a Telegram bot that runs your prospecting pipeline, manages your client roster, and gives you a command interface for your agency from your phone.

You'll start from zero accounts and end with a live bot that can find local businesses, test their contact funnels, research them with AI, and store everything in a structured database.

---

## Pre-Flight Checklist

Before you touch the terminal, get these accounts and pieces of software ready. The setup goes faster when you're not stopping to create accounts mid-way.

### Accounts You'll Need

- **Anthropic account** — add $10–20 in credits to get started. [console.anthropic.com](https://console.anthropic.com)
- **Telegram account** — you'll also need the app on your phone. [telegram.org](https://telegram.org)
- **Google account** — needed for Google Voice and the optional Sheets integration.
- **Google Cloud account** — free to create, needed for the Places API key. [console.cloud.google.com](https://console.cloud.google.com)
- **Supabase account** — free tier is sufficient to start. [supabase.com](https://supabase.com)

### Software to Install

- **Node.js v18+** — the runtime that powers the server. [nodejs.org](https://nodejs.org)
- **Cursor IDE** — AI-native code editor, recommended for managing the project. [cursor.com](https://cursor.com)
- **Claude Code** — install via terminal after Node.js is ready:

```bash
npm install -g @anthropic-ai/claude-code
```

### Things to Prepare

- **Google Voice number** — claim a free number at [voice.google.com](https://voice.google.com). This will be your test lead identity for funnel testing.
- **Test name variation** — create a believable fake name like "John T" or "Sarah M" for contact form submissions.
- **Google Sheet ID** (optional) — if you have an existing prospect sheet, grab the ID from the URL.

---

## Phase 1 — Create Your Telegram Bot

> **5 min** — Set up the bot that will be your command interface.

#### 1. Open Telegram and search for @BotFather

This is Telegram's official bot creation service. Tap **Start**.

#### 2. Send /newbot and follow the prompts

You'll choose a display name (e.g. "Agency OS") and a username ending in `_bot` (e.g. `myagencyos_bot`).

#### 3. Copy your API token

BotFather will send you an **API token** — a long string like `7412305678:AAF...`. Copy this and save it somewhere safe. You'll paste it in your `.env` file shortly.

#### 4. Get your personal Chat ID

Search for **@userinfobot** in Telegram and send any message to it. It will reply with your numeric user ID (e.g. `123456789`). Copy that number.

<div class="light-pipe p-4 my-6">

**Never share your bot token publicly.** Anyone with your token can control your bot. If it gets exposed, go back to @BotFather, send `/mybots`, select your bot, choose API Token → Revoke current token.

</div>

---

## Phase 2 — Get Your API Keys

> **10 min** — Anthropic, Google Maps, and Supabase credentials.

### Anthropic API Key

#### 1. Go to console.anthropic.com

Click **API Keys** in the sidebar → **Create Key**.

#### 2. Name it and copy

Name it `agency-bot` and click Create. **Copy the key immediately** — it is only shown once. It starts with `sk-ant-...`

<div class="light-pipe p-4 my-4">

Make sure your Anthropic account has a payment method and at least $10–20 in credits. The system uses Claude for research and analysis tasks.

</div>

### Google Maps API Key

#### 1. Go to console.cloud.google.com

Navigate to **APIs & Services → Library**.

#### 2. Enable Places API (New)

Search for **"Places API (New)"** and click Enable. Do NOT enable the old Places API.

#### 3. Create the API Key

Go to **APIs & Services → Credentials → Create Credentials → API Key**. Copy the key (starts with `AIza...`).

#### 4. Restrict the key (optional but recommended)

Click **Edit API Key** → under Application Restrictions, set it to **IP addresses** and add your server IP for security.

### Supabase Credentials

#### 1. Create a new project

Go to **supabase.com** → click **New Project**. Name it something like "agency-os" and set a strong database password.

#### 2. Navigate to Settings → API

Once the project is ready, go to **Project Settings → API**.

#### 3. Copy two values

- **Project URL** — e.g. `https://xxxx.supabase.co`
- **anon / public key** — the long `eyJ...` string

<div class="light-pipe p-4 my-6">

Use the **anon / publishable key** — NOT the secret `service_role` key. The anon key is safe to use in server-side code with Row Level Security.

</div>

---

## Phase 3 — Set Up the Project

> **15 min** — Clone the repo, install dependencies, and configure your environment.

### Clone and Install

```bash
git clone [your-repo-url]
cd elons-agent
npm install
```

The install step downloads Puppeteer (a headless browser) which may take 1–2 minutes as it downloads Chromium. This is normal.

### Create Your .env File

Create a file named `.env` in the root of the project folder and paste in the following, replacing each value with your actual keys:

```bash
# ── Anthropic (Claude AI) ──────────────────────
ANTHROPIC_API_KEY=your-key-here

# ── Telegram ───────────────────────────────────
TELEGRAM_BOT_TOKEN=from-botfather
TELEGRAM_ALLOWED_CHAT_IDS=your-numeric-id

# ── Google ─────────────────────────────────────
GOOGLE_MAPS_API_KEY=your-google-key
GOOGLE_VOICE_NUMBER=+15551234567

# ── Test Lead Identity ─────────────────────────
TEST_LEAD_NAME=Your Test Name
TEST_LEAD_EMAIL=your-gmail@gmail.com

# ── Supabase ───────────────────────────────────
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJ...

# ── Server ─────────────────────────────────────
PORT=3000
NODE_ENV=development
```

### Variable Reference

| Variable | Example Value | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-api03-...` | From Anthropic Console → API Keys |
| `TELEGRAM_BOT_TOKEN` | `7412305678:AAF...` | From @BotFather when you created the bot |
| `TELEGRAM_ALLOWED_CHAT_IDS` | `123456789` | Your numeric ID from @userinfobot |
| `GOOGLE_MAPS_API_KEY` | `AIzaSy...` | Google Cloud → Credentials. Places API must be enabled. |
| `GOOGLE_VOICE_NUMBER` | `+15551234567` | Your Google Voice number (with country code) |
| `TEST_LEAD_NAME` | `John T` | Fake name used when submitting contact forms |
| `TEST_LEAD_EMAIL` | `test@gmail.com` | Your Google Voice Gmail (receives form replies) |
| `SUPABASE_URL` | `https://xxx.supabase.co` | Project URL from Supabase Settings → API |
| `SUPABASE_ANON_KEY` | `eyJ...` | anon/public key from Supabase Settings → API |
| `PORT` | `3000` | HTTP port the server listens on |
| `NODE_ENV` | `development` | Set to `production` when deployed to a server |

---

## Phase 4 — Set Up the Database

> **5 min** — Run the migration to create your prospects table in Supabase.

#### 1. Find the migration file

In your project folder, open `data/migrations/001_create_prospects.sql`. Copy the entire contents.

#### 2. Open the Supabase SQL Editor

Go to your **Supabase dashboard** → select your project → click **SQL Editor** in the left sidebar.

#### 3. Paste and run

Click the **+** icon to create a new query. Paste the SQL. Click **Run** (or press `Cmd+Enter`). You should see: `Success. No rows returned.`

#### 4. Verify

Click **Table Editor** in the sidebar — you should see a `prospects` table listed.

<div class="glow-trace p-4 my-6">

The `prospects` table tracks every lead through the full pipeline: **new → funnel_tested → researched → called → signed**. Every command you run feeds into and reads from this table.

</div>

---

## Phase 5 — Launch and Test

> **5 min** — Start the server and verify everything is connected.

### Start the Server

```bash
npm run dev
```

### Expected Output

```
✓ Telegram bot initialized
✓ Supabase connected
✓ Server running on port 3000
```

### Test Commands — Send These to Your Bot

- `/start` — should reply with a welcome message
- `/dashboard` — should reply with agency overview stats
- `/status` — system health check, should confirm all services online
- `/prospect roofing companies [Your City] 3` — runs the full prospecting pipeline (takes ~1–2 min)

<div class="stark-button-orange my-10" style="display: block; text-align: center;">
You're live. The prospect command finds local businesses, tests their contact forms, and compiles everything in Supabase — fully automated.
</div>

---

## Telegram Command Reference

| Command | Description |
|---|---|
| `/start` | Welcome message and quick-start overview |
| `/dashboard` | Agency overview — client count, pipeline stats, recent activity |
| `/newclient` | Add a new client to your roster (interactive wizard) |
| `/clients` | List all active clients with status overview |
| `/deleteclient [id]` | Remove a client by their ID (get the ID from /clients) |
| `/status` | System health check — confirms API connections are live |
| `/prospect [niche] [city] [count]` | Launch the full prospecting pipeline: scrape → test funnels → research → brief |
| `/help` | Show full command list with usage examples |

---

## Troubleshooting

### Bot not responding to my messages

This is almost always a configuration issue. Check in order:

1. Verify `TELEGRAM_BOT_TOKEN` in your `.env` matches exactly what BotFather gave you — no extra spaces or quotes
2. Verify `TELEGRAM_ALLOWED_CHAT_IDS` is your numeric user ID (from @userinfobot) — not a username
3. Restart the server with `npm run dev` after making any `.env` changes (the server doesn't auto-reload env vars)
4. Make sure you messaged _your_ bot (the one you created), not BotFather

### Places API returns REQUEST_DENIED

The API key exists but doesn't have access to the Places API.

1. Go to **console.cloud.google.com** → APIs & Services → Library
2. Search for **"Places API (New)"** — make sure it shows as Enabled (not the legacy Places API)
3. If billing isn't set up, add a credit card (Google gives $200/month free credits)
4. Wait 1–2 minutes for the API activation to propagate, then retry

### Claude Code authentication expired

If Claude Code stops working or throws an auth error, reset the auth file and re-authenticate:

```bash
rm -rf ~/.claude/auth.json
claude
```

This will open a browser login flow. Complete it and Claude Code will be re-authenticated.

### Supabase connection error on startup

Two common mistakes:

1. `SUPABASE_URL` must end with `.supabase.co` — copy it exactly from Settings → API, don't retype it
2. `SUPABASE_ANON_KEY` must be the **anon / public** key (starts with `eyJ`) — NOT the secret `service_role` key
3. Make sure there are no trailing spaces or invisible characters in your `.env` values

### npm install fails or Puppeteer won't install

Puppeteer downloads Chromium during install and can fail on some systems.

```bash
node --version   # Must be v18 or higher
npm cache clean --force
npm install
```

If you're on an M1/M2 Mac and Chromium errors, try: `PUPPETEER_SKIP_DOWNLOAD=true npm install` then configure Puppeteer to use your system Chrome.

---

Follow **@natevanwag** on IG for more AI agency builds.
