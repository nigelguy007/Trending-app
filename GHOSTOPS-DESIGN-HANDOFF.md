# GhostOps — Design Handoff

**Date:** 8 August 2026
**Owner:** Nigel Guy
**Purpose:** The design system and brief for all GhostOps frontend work. Paste this into any Claude session (or keep in the repo as `/design/DESIGN.md`) alongside the Claude Code handoff. The prototype `ghostops-mvp.jsx` is the visual reference implementation; this document is the rationale and the rules for extending it.

---

## 1. Design concept: carbon copy

GhostOps is a tool for people who write as someone else. The visual identity comes from carbon paper — the original technology for producing a faithful copy of someone's words. That gives us the accent colour (carbon-paper blue), the "CC" mark in the header, and the general register: a working document, not a marketing surface.

The product is an operator console used daily for billable work. It should feel like a well-set piece of stationery: quiet, precise, light background, generous whitespace, one confident accent. Never dark mode by default, never gradients, never decorative illustration.

## 2. Tokens

Colour — use these names in Tailwind config, no ad-hoc hex values anywhere:

| Token | Hex | Use |
|---|---|---|
| `bg` | `#F5F6F4` | App background (cool porcelain, not cream) |
| `panel` | `#FFFFFF` | Cards, modals, inputs on hover |
| `ink` | `#181D22` | Primary text, primary dark elements |
| `ink-soft` | `#5A636C` | Secondary text, labels, metadata |
| `line` | `#E3E6E2` | Borders, dividers |
| `carbon` | `#2B4C9B` | Accent: primary buttons, active states, links, the CC mark |
| `carbon-soft` | `#EDF1FA` | Selected/active surfaces |
| `approve` / `approve-soft` | `#2E6B4F` / `#EAF3EE` | Approved status |
| `reject` / `reject-soft` | `#9B3B2B` / `#F9EEEB` | Rejected status, destructive actions |
| `amber` / `amber-soft` | `#8A6D1F` / `#F7F1DE` | Awaiting-client status |

Status colours are semantic and fixed. A status is always shown as `fg` on `soft` in a small rounded chip, plus a 3px left border on the draft card in the status colour. Never communicate status by colour alone — the chip always carries the label text.

## 3. Typography

Three faces, three jobs. No others.

- **Fraunces (500/600):** display only — page titles, client monogram stamps, the wordmark. Never body text, never buttons. It carries the stationery personality; used sparingly it stays distinctive, used widely it becomes noise.
- **Inter (400/500/600):** everything functional — body, buttons, inputs, navigation.
- **JetBrains Mono (400/500):** system metadata — section labels (uppercase, 0.1em tracking, 11px), angle labels on drafts, review-link URLs, tokens. Mono signals "machine-generated or system-level," which is exactly what these elements are.

Scale: 30/22 display (Fraunces), 14.5/14/13.5 body (Inter), 12.5/11.5/11/10.5 metadata. Line height 1.55–1.6 for post bodies — drafts must read like LinkedIn posts, with real line breaks preserved (`white-space: pre-wrap`).

## 4. Signature elements (protect these)

1. **Client monogram stamps:** 36px ink squares with white Fraunces initials, 4px radius. They read as a ghostwriter's letterhead stamp and are the fastest client identifier in the sidebar. Keep them square, keep them ink — no avatars, no photos, no colour-per-client.
2. **The CC mark:** small mono "CC" chip next to the wordmark, carbon border. It is the brand mark. Don't enlarge it, animate it, or explain it in the UI.
3. **Status left-border on draft cards:** 3px, status colour. The pipeline should be scannable by border colour down the page.

## 5. Layout

Operator view: fixed-width sidebar (220–260px, clients + profile actions) and a fluid main column, max content width 1100px. Below 760px the grid collapses to a single column, sidebar first. Cards: 8px radius, 1px `line` border, near-invisible shadow (`0 1px 2px rgba(24,29,34,0.04)`). Spacing rhythm in 4px steps; card padding 16px; 24px between major sections.

Client review page: single column, max 640px, mobile-first — this page is mostly opened from a phone notification. One draft per card, decision buttons full-width on small screens, thumb-reachable.

## 6. Copy rules

Interface copy follows the same discipline as the visual system:

- Buttons say what happens: "Send for approval," "Push to scheduler," "Generate 3 drafts." Never "Submit," "Go," "Done."
- An action keeps its name across the flow: "Send for approval" produces the status "Awaiting client."
- The review page addresses the client by first name and explains the whole interaction in one sentence ("approve, reject, or leave a note on each draft below — no login needed").
- Errors say what failed and what to do: "Generation failed — check the trigger and try again." Never apologise, never say "Oops."
- Empty states direct: "No drafts yet. Add a trigger above and generate."
- No exclamation marks anywhere in the operator view. One is permitted on the client review success state if it earns it.

## 7. Motion and states

Motion budget is near zero: toast slide-in, button hover darken, nothing else. No skeleton shimmer — use plain "Loading workspace…" text in `ink-soft`. Generation in progress replaces the button label with "Writing in their voice…" and disables it; no spinner theatre.

Required states for every component before it ships: default, hover, focus-visible (2px carbon outline, 2px offset), disabled (50% opacity), loading, empty, error. `prefers-reduced-motion` kills all transitions.

## 8. What to refuse

These will come up as "improvements." The answer is no:

- Dark mode (later, maybe; not before paying users ask)
- Per-client accent colours or avatar uploads
- Dashboard stats/charts on the operator home (this is a pipeline tool, not an analytics product)
- Emoji in interface copy or status chips
- A marketing-style hero inside the app
- Cream/terracotta or black/acid-green palette drift — the porcelain/ink/carbon system is the identity

## 9. Extending the system

New components inherit from what exists: if it's a container, it's the card recipe; if it's metadata, it's mono; if it's an action, it's one of the three button styles (primary carbon, secondary outlined ink, ghost). Before adding a fourth button style or a new colour, the correct move is to restate the problem — the system as defined covers a pipeline tool's full surface. When something genuinely new is needed (e.g. the Phase 4 batch-send flow), design it as a variant of the review card, not a new pattern.
