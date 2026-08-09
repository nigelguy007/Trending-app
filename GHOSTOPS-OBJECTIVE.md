# GhostOps — Objective

**Date:** 9 August 2026
**Owner:** Nigel Guy
**Purpose:** The product rationale — why this, why now, why this over the alternatives. Read alongside `/design/DESIGN.md` (visual system) and the Claude Code build handoff (technical plan) in the repo.

---

The B2B creator-tools play — specifically a **ghostwriting operations tool for people who run LinkedIn content for clients**. Not another AI post generator (that market is saturated and race-to-the-bottom). The tool for the *operator*: the ghostwriter, VA, or agency managing 3–10 clients' voices.

**Why this over the others:** you're the target user. You run Karen's content engine manually — voice capture, batch drafting, Metricool scheduling, approval loops. You built PostGenius, so half the components exist. And B2B operators pay monthly for tools that save billable hours; consumers churn.

**The weak point, stated upfront:** the market is smaller than consumer, and incumbents (Taplio, AuthoredUp) are adjacent. Your wedge is that they serve the *creator posting as themselves*, not the operator managing multiple client voices with approval workflows. Validate that distinction actually matters before building much.

## MVP scope — one workflow, end to end

1. **Client voice profiles** — per-client: 10–15 sample posts, tone rules, banned phrases, topics. This is your existing PostGenius voice system, multi-tenant.
2. **Batch draft generation** — pick a client, feed a trigger (article link, voice note, trend), get 3 drafts in their voice.
3. **Client approval link** — the actual differentiator. Send a no-login link; client approves, rejects, or comments per post. This kills the WhatsApp/email approval mess every ghostwriter complains about.
4. **Push to scheduler** — Metricool or Buffer API on approval. Don't build scheduling yourself.

Explicitly out of MVP: analytics, engagement tools, multi-platform, team seats.

## Validation before code

You know this space — post in ghostwriter/agency communities asking how they handle client approvals today. If nobody describes pain, stop. Price at £29–49/month per seat; if early conversations balk at that, the wedge is wrong.

## Build

2–3 weeks given your stack — Expo or web app, Supabase, Claude API for drafting, Metricool API you've already worked with.

---

Want the approval-link flow spec'd out first, since that's the piece that makes or breaks it?
