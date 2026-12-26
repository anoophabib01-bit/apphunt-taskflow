# Taskflow AI

> The AI task agent that breaks down your goals into steps — from voice, photo, or plain English.

**Live:** https://taskflow-ai-production-aea695e7.up.railway.app | **Stack:** Next.js 16 · Supabase · OpenAI GPT-4o · Tailwind 4

---

## What It Does

Taskflow AI takes a vague intention — "plan a trip to Japan," a voice memo from a meeting, or a photo of a whiteboard — and converts it into a structured, actionable task list with priorities, deadlines, and subtasks.

**Input modes:**
- 📝 **Text** — type any goal or to-do
- 🎤 **Voice** — speak naturally (Web Speech API)
- 📷 **Photo** — snap a whiteboard, screenshot, or handwritten note (GPT-4o Vision)

**Output:** Structured JSON tasks with title, description, priority, deadline, and subtasks.

## Quick Start

```bash
git clone https://github.com/anoophabib01-bit/apphunt-taskflow.git
cd apphunt-taskflow
npm install
cp .env.local.example .env.local
# Fill in Supabase + OpenAI keys
npm run dev
```

Open http://localhost:3000

## Required Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# OpenAI
OPENAI_API_KEY=sk-...

# Stripe (payments)
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Sentry (error monitoring)
SENTRY_DSN=https://...
SENTRY_AUTH_TOKEN=...
SENTRY_ORG=...
SENTRY_PROJECT=taskflow-ai
NEXT_PUBLIC_SENTRY_DSN=https://...

# Resend (email)
RESEND_API_KEY=re_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database Setup

The app uses Supabase PostgreSQL with the following tables:

```sql
-- Run in Supabase SQL Editor or via supabase/migrations/
-- Schema is in supabase-schema.sql at the repo root

-- Key tables:
-- profiles — user profiles (auto-created via trigger on auth signup)
-- tasks — user tasks with AI-generated breakdowns
```

### Auth Setup

Email confirmation is **auto-confirmed via DB trigger** — users can log in immediately after signup. The trigger is in `auto-confirm-email.sql`.

## Project Structure

```
taskflow-ai/
├── src/app/
│   ├── (auth)/
│   │   ├── login/page.tsx           # Login form
│   │   └── signup/page.tsx          # Signup form
│   ├── (app)/
│   │   ├── dashboard/page.tsx       # Main task list
│   │   ├── tasks/[id]/page.tsx      # Individual task detail
│   │   └── settings/page.tsx        # User preferences
│   ├── api/
│   │   ├── auth/login/route.ts      # Login API
│   │   ├── auth/signup/route.ts     # Signup API
│   │   ├── ai/breakdown/route.ts    # Text → task breakdown
│   │   ├── ai/voice/route.ts        # Voice → transcript → breakdown
│   │   ├── ai/image/route.ts        # Image → tasks via Vision API
│   │   ├── tasks/route.ts           # Task CRUD
│   │   └── checkout/route.ts        # Stripe checkout
│   └── layout.tsx
├── src/components/
│   ├── TaskInput.tsx                 # Voice + text + image input
│   ├── TaskList.tsx                  # Rendered task list
│   ├── TaskCard.tsx                  # Individual task card
│   ├── VoiceRecorder.tsx             # Mic button, waveform
│   └── ImageUploader.tsx             # Camera/file upload
├── src/lib/
│   ├── ai/prompts.ts                 # GPT-4o system prompts
│   ├── ai/breakdown.ts               # Core LLM breakdown function
│   ├── ai/voice.ts                   # Web Speech API wrapper
│   ├── ai/image.ts                   # Vision API integration
│   ├── db/queries.ts                 # Supabase CRUD
│   └── db/schema.ts                  # TypeScript types
├── supabase/
│   ├── config.jsonc                  # Supabase local config
│   └── migrations/
│       ├── 001_initial.sql           # Initial schema
│       └── 002_all_apps.sql          # All app schemas (shared)
├── supabase-schema.sql               # Full schema (run this)
├── auto-confirm-email.sql            # DB trigger for auto-confirm
└── AGENTS.md                         # AI agent instructions
```

## Core AI Flow

```
User Input (text/voice/image)
         │
         ▼
   API Route (/api/ai/breakdown | voice | image)
         │
         ▼
   GPT-4o with structured JSON output
   Prompt: "Break this into 8-12 actionable tasks"
         │
         ▼
   Parse JSON → Supabase insert
         │
         ▼
   Dashboard renders task list
```

### Text Breakdown Prompt

The core prompt (in `src/lib/ai/prompts.ts`) instructs GPT-4o to:
1. Parse the user's vague goal
2. Generate 8-12 actionable tasks
3. Assign priority (high/medium/low)
4. Suggest deadlines
5. Include nested subtasks
6. Return structured JSON

### Voice Input

Uses the browser-native **Web Speech API** (free, no API key). Falls back to OpenAI Whisper for unsupported browsers.

### Image Input

Sends the image directly to **GPT-4o Vision** along with a text prompt — no separate image pipeline needed.

## Railway Deployment

Taskflow AI is live and running on Railway.

### Live URL

**https://taskflow-ai-production-aea695e7.up.railway.app**

### Railway Project Details

| Field | Value |
|---|---|
| **Project name** | taskflow-ai |
| **Project ID** | `e4b49014-4160-4110-8e95-4b7e4edcdfed` |
| **Environment** | production |
| **Environment ID** | `0a13e190-8353-499b-bedd-1291a3157a35` |
| **Region** | sfo (San Francisco) |
| **Status** | ✅ Online |
| **Replicas** | 1 running, 0 crashed |

### Service Details

| Field | Value |
|---|---|
| **Service name** | taskflow-ai |
| **Service ID** | `cef76a70-6eac-4f9d-b013-71425f900eab` |
| **Latest deployment ID** | `418ec21a-66a4-4615-a317-0216da929f72` |
| **Deployment status** | ✅ SUCCESS |
| **Last deployed** | 2026-12-26 16:42:59 IST |
| **Public domain** | `taskflow-ai-production-aea695e7.up.railway.app` |
| **Internal domain** | `taskflow-ai.railway.internal` |
| **Port** | 3000 |
| **Build system** | Nixpacks (auto-detected from package.json) |
| **Start command** | `next start` (from `package.json` scripts) |

### Environment Variables on Railway

These are set in the Railway dashboard (not in code):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (client-side) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (client-side) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase admin key (server-side only) |
| `PORT` | Set to `3000` by Railway |
| `RAILWAY_*` | Auto-injected by Railway (project, env, service IDs, domains) |

> **Note:** `OPENAI_API_KEY`, `STRIPE_*`, `SENTRY_*`, and `RESEND_API_KEY` are **not yet set** on Railway. The app deploys and auth works because those features aren't wired up yet. Add them in the Railway dashboard when building those features.

### How to Deploy Updates

```bash
# 1. Make your code changes locally

# 2. Commit and push to GitHub
git add -A
git commit -m "feat: your change"
git push

# 3. Railway auto-deploys from the main branch
#    Watch the deploy: railway logs
```

### How to Redeploy Manually

```bash
railway redeploy
```

### How to View Logs

```bash
# Tail live logs
railway logs

# Open in browser
railway open
```

### How to SSH into the Running Container

```bash
railway shell
```

### How to Update Environment Variables

```bash
# Set a variable
railway variables set OPENAI_API_KEY=sk-...

# List all variables
railway variables
```

### How to Connect a Custom Domain

1. Go to Railway dashboard → taskflow-ai → Settings → Domains
2. Add your domain
3. Update your DNS CNAME to point to `taskflow-ai-production-aea695e7.up.railway.app`

### Deployment History

| Deployment ID | Status | Date |
|---|---|---|
| `418ec21a` | ✅ SUCCESS | 2026-12-26 16:42 IST |
| `059d7f11` | REMOVED | 2026-12-26 16:42 IST |
| `6ee5baf3` | REMOVED | 2026-12-26 16:42 IST |
| `c689b4a8` | REMOVED | 2026-12-26 13:51 IST |
| `8e6dd7c2` | REMOVED | 2026-12-26 13:44 IST |
| ... | ... | ... |

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router) |
| UI | Tailwind CSS 4.3 + shadcn/ui |
| Auth | Supabase Auth (email + OAuth) |
| Database | Supabase PostgreSQL |
| AI | OpenAI GPT-4o |
| Voice | Web Speech API (browser-native) |
| Vision | GPT-4o Vision |
| Payments | Stripe |
| Email | Resend |
| Monitoring | Sentry |
| PWA | next-pwa |
| Hosting | Vercel or Railway |

## Roadmap

### P0 (Core)
- [x] Text-based goal breakdown
- [x] Auth (signup/login)
- [x] Task CRUD
- [ ] Voice input (Web Speech API)
- [ ] Image input (GPT-4o Vision)
- [ ] PWA install prompt

### P1 (Soon)
- [ ] Subtask management
- [ ] Task categories/tags
- [ ] Email reminders
- [ ] Whisper fallback for voice
- [ ] Regenerate breakdown

### P2 (Later)
- [ ] Team workspaces
- [ ] Calendar sync
- [ ] Notion/Linear export
- [ ] Local LLM option (Pro tier)

## Product Hunt Strategy

- **Category:** AI Agents (6.8% top-5 rate — 6x better than Productivity)
- **Positioning:** "Your AI agent that breaks down goals into steps"
- **Comment hook:** "What's the most complex goal you've broken down?"

See the full strategy in the [apphunt-suite](https://github.com/anoophabib01-bit/apphunt-suite) repo under `plans/Taskflow AI.md`.

## Contributing

This is a solo/agent-built project. PRs welcome for bug fixes.

## License

MIT
