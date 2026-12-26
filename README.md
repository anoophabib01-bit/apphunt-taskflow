# Taskflow AI

The AI task agent that breaks down your goals into steps — from voice, photo, or plain English.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.local.example .env.local
# Add your OPENAI_API_KEY

# Run dev server
npm run dev
```

Open http://localhost:3000

## What It Does

1. **Type, speak, or snap a photo** of your goal
2. **AI breaks it down** into 8-12 prioritized, actionable tasks with deadlines
3. **Get things done** — review, edit, complete tasks

## Tech Stack

- **Frontend:** Next.js 16 + React 19 + Tailwind CSS
- **AI:** OpenAI GPT-4o (text + image) + Whisper (voice)
- **Voice:** Web Speech API (browser-native) + Whisper fallback
- **Database:** Supabase (PostgreSQL) — demo mode uses localStorage
- **Hosting:** Vercel-ready

## Project Structure

```
taskflow-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Main app
│   │   └── api/
│   │       ├── ai/
│   │       │   ├── breakdown/route.ts    # Text → task breakdown
│   │       │   ├── image/route.ts        # Image → task breakdown
│   │       │   ├── voice/route.ts        # Voice → transcript
│   │       │   └── regenerate/route.ts   # Regenerate breakdown
│   │       └── tasks/route.ts            # Save tasks
│   └── components/
│       ├── Dashboard.tsx         # Main app component
│       ├── TaskInput.tsx         # Text/voice/image input
│       └── TaskCard.tsx          # Individual task display
├── supabase/
│   └── migrations/
│       └── 001_initial.sql       # Database schema
└── src/lib/
    ├── ai/prompts.ts             # LLM prompts
    └── db/schema.ts              # TypeScript types
```

## Environment Variables

```env
OPENAI_API_KEY=sk-...          # Required for AI features
NEXT_PUBLIC_SUPABASE_URL=...    # For production (optional)
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Build

```bash
npm run build    # Production build
npm run start    # Start production server
```

## Product Hunt Launch Target

- **Category:** AI Agents (6.8% top-5 rate)
- **Launch timing:** Sunday 12:01 AM Pacific
- **Target:** Top 5 Product of the Day
- **See:** `../plans/Taskflow AI.md` for full launch strategy
