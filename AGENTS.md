# Agent Handoff — Taskflow AI

This file contains the context a new AI agent (or human) needs to continue building this project.

## What This App Is

Taskflow AI is an AI task agent that takes a vague goal (from text, voice, or photo) and breaks it down into structured, actionable tasks. Think "plan a trip to Japan" → 12 tasks with priorities and deadlines.

**Current status:** Auth is fully working (signup, login, email auto-confirmed). Dashboard shell exists. Core AI breakdown features need to be wired up.

## Key Decisions Already Made

- **Auth:** Supabase Auth with auto-confirmed email (DB trigger in `auto-confirm-email.sql`)
- **AI:** OpenAI GPT-4o for all LLM calls (structured JSON output)
- **Voice:** Web Speech API (browser-native, free) with Whisper fallback
- **Vision:** GPT-4o Vision (send image + prompt in one API call)
- **Database:** Supabase PostgreSQL with `profiles` and `tasks` tables
- **Payments:** Stripe (free/pro tier)
- **Deployment:** Railway (live at https://taskflow-ai-production-aea695e7.up.railway.app)

## File Structure

```
src/app/
├── (auth)/login/page.tsx           # Login form
├── (auth)/signup/page.tsx          # Signup form
├── (app)/dashboard/page.tsx        # Main task list view
├── (app)/pricing/page.tsx          # Pricing page
├── (app)/blog/page.tsx             # Blog
├── (app)/privacy/page.tsx          # Privacy policy
├── (app)/terms/page.tsx            # Terms
├── api/
│   ├── auth/signup/route.ts        # Signup API (auto-confirm via DB trigger)
│   ├── auth/login/route.ts         # Login API
│   ├── ai/breakdown/route.ts       # Text → task breakdown (core)
│   ├── ai/voice/route.ts           # Voice → transcript → breakdown
│   ├── ai/image/route.ts           # Image → tasks via Vision API
│   ├── ai/regenerate/route.ts      # Regenerate a breakdown
│   ├── tasks/route.ts              # Task CRUD
│   └── checkout/route.ts           # Stripe checkout
├── layout.tsx
└── page.tsx                        # Landing page

src/components/
├── TaskInput.tsx                   # Voice + text + image input bar
├── TaskList.tsx                    # Rendered task list
├── TaskCard.tsx                    # Individual task with subtasks
├── TaskForm.tsx                    # Inline task creation form
├── Dashboard.tsx                   # Dashboard wrapper
├── Navbar.tsx / Footer.tsx         # Shell components
├── CookieConsent.tsx               # Cookie banner
└── animations/                     # Framer motion helpers

src/lib/
├── ai/prompts.ts                   # GPT-4o system prompts
├── db/queries.ts                   # Supabase CRUD operations
└── db/schema.ts                    # TypeScript types

supabase/
├── migrations/001_initial.sql      # Initial schema
├── migrations/002_all_apps.sql     # All app schemas
└── config.jsonc                    # Supabase local config

supabase-schema.sql                 # Full schema (run in Supabase SQL editor)
auto-confirm-email.sql              # DB trigger for auto-confirming emails
```

## What's Working

- ✅ User signup (email + password)
- ✅ User login
- ✅ Email auto-confirmation (DB trigger)
- ✅ Profile auto-creation (trigger on auth signup)
- ✅ Landing page, login/signup pages
- ✅ Dashboard shell
- ✅ Cookie consent
- ✅ Pricing, blog, privacy, terms pages
- ✅ Railway deployment

## What Needs Building

### P0 — Core AI Features
1. **Wire up `/api/ai/breakdown`** — call GPT-4o with the prompt in `src/lib/ai/prompts.ts`, parse JSON, insert tasks into Supabase
2. **Wire up voice input** (`/api/ai/voice`) — Web Speech API in frontend → transcript → same breakdown endpoint
3. **Wire up image input** (`/api/ai/image`) — send image to GPT-4o Vision → same breakdown endpoint
4. **Wire up task CRUD** — connect `/api/tasks` to `src/lib/db/queries.ts`, render in TaskList

### P1 — Polish
5. Regenerate button
6. Subtask expand/collapse
7. Task categories
8. PWA manifest + service worker

## Database Schema

Key tables (defined in `supabase-schema.sql`):
- `profiles` — user profiles (auto-created via trigger)
- `tasks` — user tasks with AI breakdown data

## Environment Variables

See `.env.local.example` for the full list. Key ones:
- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — Server-side admin
- `OPENAI_API_KEY` — GPT-4o
- `STRIPE_SECRET_KEY` + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Payments
- `SENTRY_DSN` — Error tracking

## Important Notes

- The `supabase/` folder is linked to the `vvliaujndcpzjofydbpg` project — run `supabase link` to reconnect
- SQL fix scripts (fix-*.sql, check-*.sql) were used during development — they're kept for reference but aren't needed in production
- Auth uses Supabase (NOT Clerk, despite the package.json entry — that's leftover from a previous scaffold)
- Email confirmation is disabled via DB trigger — ENABLE THIS for production

## How to Continue

1. Read the full plan: `apphunt-suite/plans/Taskflow AI.md`
2. Start with P0 item #1 — wire up the AI breakdown endpoint
3. Test locally: `npm run dev` → http://localhost:3000
4. Deploy to Railway or Vercel
