# GhostOps — Claude Code Build Handoff

**Date:** 8 August 2026
**Owner:** Nigel Guy
**Goal:** Take the validated MVP prototype (React artifact, `ghostops-mvp.jsx`) to a deployable production web app.
**Product:** Voice operations tool for ghostwriters and agencies managing LinkedIn content for 3–10 clients. Core loop: client voice profile → AI draft generation → no-login client approval link → push to scheduler.

---

## 1. What exists and what this build is

The prototype (`ghostops-mvp.jsx`, included alongside this doc) proves the full loop in a single React file: multi-client voice profiles, live Claude draft generation, an in-app simulation of the client review link, approve/reject with comments, and a stubbed scheduler push. It uses artifact-local storage and simulates the review link inside one session.

Production replaces three things:

1. Artifact storage → Supabase (Postgres, RLS per operator)
2. Simulated review link → real hosted URL per batch, token-gated, no login
3. Stubbed push → Metricool API integration (Buffer as fallback)

Do not redesign the UX. The prototype's flow and visual system (porcelain ground, ink text, carbon blue `#2B4C9B` accent, Fraunces/Inter/JetBrains Mono) are the spec. Port it, don't reinvent it.

## 2. Stack decisions (made — do not relitigate)

- **Framework:** Next.js 14+ (App Router), TypeScript
- **DB/Auth:** Supabase — operator auth via email magic link; clients never authenticate
- **LLM:** Anthropic API, `claude-sonnet-4-6`, key server-side only, called from a route handler
- **Scheduler:** Metricool API first (Nigel has an existing working integration pattern from the Karen Palmer content engine — ask him for the connection details rather than rebuilding from docs blind). Buffer API as the fallback if Metricool's post-creation endpoint blocks third-party scheduling for this use case.
- **Hosting:** Vercel
- **Styling:** Tailwind, tokens lifted from the prototype's `T` object

## 3. Data model

```sql
-- operators authenticate; everything hangs off operator_id with RLS
create table clients (
  id uuid primary key default gen_random_uuid(),
  operator_id uuid references auth.users not null,
  name text not null,
  handle text,
  tone text,
  banned text,
  samples text not null,
  created_at timestamptz default now()
);

create table drafts (
  id uuid primary key default gen_random_uuid(),
  operator_id uuid references auth.users not null,
  client_id uuid references clients on delete cascade not null,
  angle text,
  body text not null,
  trigger text,
  status text not null default 'draft'
    check (status in ('draft','awaiting','approved','rejected','pushed')),
  client_comment text,
  created_at timestamptz default now()
);

create table review_links (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients on delete cascade not null,
  token text unique not null,        -- 32+ chars, crypto random
  expires_at timestamptz not null,   -- default 14 days
  created_at timestamptz default now()
);
```

RLS: operators read/write only their own rows. The review route bypasses operator auth using the token — implement as a server route that validates the token, joins to the client, and exposes only drafts in `awaiting|approved|rejected` for that client. The client-side review page gets no Supabase credentials; all reads/writes go through route handlers.

## 4. Build phases (in order, each independently shippable)

**Phase 1 — Port and persist (target: first session)**
Scaffold Next.js + Supabase. Port the prototype UI into components. Operator auth. Client CRUD and voice profiles persisted. Draft generation via `/api/generate` route handler using the prototype's prompt verbatim (it works — see §5). Draft editing, status pipeline, delete.

**Phase 2 — Real review links**
`POST /api/review-links` creates a token per client. Route `/r/[token]` renders the review page: mobile-first, no login, approve/reject/comment per draft, decisions written through a server route. Expired or invalid token gets a plain "link expired, ask your ghostwriter for a new one" state. Copy-link button in the operator view replaces the prototype's view toggle.

**Phase 3 — Scheduler push**
Metricool integration: on push, create a scheduled post (or draft post if scheduling params absent) against the connected brand. Store the external post ID on the draft. Surface push failures inline on the draft card with the raw error, not a generic message. If Metricool's API proves unsuitable, swap to Buffer behind the same internal interface — define `SchedulerAdapter` from the start.

**Phase 4 — Polish for first paying users**
Notification email to operator on client decision (Supabase edge function + Resend). Batch send (send all drafts for a client in one link). Basic usage guard on the generate endpoint (rate limit per operator).

Out of scope entirely: analytics, engagement features, multi-platform posting, team seats, billing. Do not build these even if they look easy.

## 5. Generation prompt

Use the prompt from `ghostops-mvp.jsx` `generateDrafts()` unchanged as the baseline: client name/positioning, tone rules, banned list, samples separated by `---`, trigger, three drafts with distinct angles, JSON-only response. Two production changes only: move it server-side, and add a post-parse validator that rejects any draft containing a banned phrase (case-insensitive) and regenerates once before surfacing an error.

## 6. Acceptance criteria

- Operator signs up, adds a client with samples, generates 3 drafts, sends for approval, copies a review link — under 5 minutes, no docs needed
- Review link works on a phone with no account, and a decision made there appears in the operator pipeline within one refresh
- A pushed draft appears in the connected Metricool brand's planner
- An operator can never see or touch another operator's clients or drafts (verify RLS with a second test account, not by inspection)
- Anthropic key never reaches the browser

## 7. Known risks to check early

- Metricool API scope: confirm post creation for LinkedIn company pages vs personal profiles before Phase 3 — the personal-profile limitation bit the Karen Palmer setup before. If personal profiles are blocked at the API level, that's a product constraint to surface, not a bug to work around.
- Review link security: token in URL is the whole auth model. Long tokens, expiry, and no draft content in any unauthenticated list endpoint. Don't add "convenience" endpoints that enumerate links.
- Prompt cost: 15 samples per client per generation is fine at MVP volume; note token usage per call in logs so pricing can be set from real numbers later.

## 8. First 30 minutes

1. `npx create-next-app@latest ghostops --typescript --tailwind --app`
2. Create Supabase project, run §3 schema, enable RLS, write policies
3. Copy `ghostops-mvp.jsx` into the repo as `/reference/prototype.jsx` — it is the UX and prompt spec
4. Env: `ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
5. Build Phase 1, deploy to Vercel at the end of it, then stop and review with Nigel before Phase 2
