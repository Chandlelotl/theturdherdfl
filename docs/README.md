# The Turd Herd — Project Docs Pack

Documentation pack for building the Turd Herd landing page (Orlando pet waste removal, Fiverr client Laura Boettcher). Designed to be dropped next to (or inside) the Next.js repo and used by Claude Code.

## How to use with Claude Code

1. Create the repo, copy `CLAUDE.md` from this pack into the repo root.
2. Put this folder in the repo as `/docs`.
3. Work through `00-PHASES.md` top to bottom — one phase per Claude Code session. Each phase lists which docs to read and its acceptance criteria.
4. Design screenshots (approved by client) are the visual source of truth; these docs are the functional source of truth. When they conflict on copy, follow `02-page-spec.md`.

## Contents

| File | What it covers |
|---|---|
| `CLAUDE.md` | Drop into repo root — project context + rules for Claude Code |
| `00-PHASES.md` | **Start here.** Phased build plan with checklists |
| `01-project-overview.md` | Business, goals, scope, success criteria |
| `02-page-spec.md` | Section-by-section spec with final copy |
| `03-tech-architecture.md` | Stack, flow, folder structure, conventions |
| `04-stripe-setup.md` | Step-by-step Stripe Dashboard setup (no-code) |
| `05-seo-analytics.md` | Meta tags, JSON-LD, Meta Pixel events |
| `06-deployment-qa.md` | Vercel, domain, SSL, QA checklist |
| `07-client-questions.md` | Open questions for Laura + draft message |

## Current status (July 24, 2026 — after Laura's replies)

- Requirements received, design screenshots approved by client
- Stripe feasibility confirmed: custom-field dropdown + optional add-on items both supported on Payment Links, no code required
- **Client confirmed:** billing = BOTH weekly and monthly options (pricing cards need a billing toggle) · domain = **TheTurdHerdFL.com** · owner will create the Stripe account and invite Awais · logo/social links still being checked
- **Remaining decision:** exact monthly amounts (see `07-client-questions.md` Q1) — build proceeds with ×4.33 placeholder prices
- Phases 1–2 (build) can start now
