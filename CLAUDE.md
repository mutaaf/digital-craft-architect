# Digital Craft Architect - AI Knowledge Base

> Marketing site + live AI demo platform for construction and real estate professionals.

**See Also:**
- [KNOWLEDGE_BASE.md](./KNOWLEDGE_BASE.md) - Detailed technical reference
- [docs/DECISIONS.md](./docs/DECISIONS.md) - Architecture decision records
- [docs/CHANGELOG.md](./docs/CHANGELOG.md) - Version history and changes

## Project Overview

### What This Is
A React + TypeScript SPA that serves as both a marketing website and an interactive demo platform. Visitors from construction or real estate companies enter their website URL, the app scrapes and analyzes their site, then runs AI-powered demos personalized to their brand — including lead response chat, estimate generation, property deal analysis, and live AI voice negotiation calls.

### Why It Exists
- Demonstrate AI automation capabilities to traditional industry businesses
- Let prospects experience AI tools customized to their own company before buying
- Showcase voice AI negotiation, deal analysis, lead qualification, and review management

### Who It's For
- Construction company owners evaluating AI automation
- Real estate investors and agents exploring AI-powered deal analysis and outbound calling
- Event planning businesses (early stage vertical)

---

## Architecture Overview

### Tech Stack
| Layer | Technology | Version |
|-------|------------|---------|
| Frontend | React + TypeScript | 18.3 / 5.5 |
| Build | Vite + SWC | 5.4 |
| Styling | Tailwind CSS + shadcn/ui | 3.4 |
| State | React Query + Context + sessionStorage/localStorage | 5.56 |
| Backend | Vercel Serverless Functions (Node.js) | - |
| AI | OpenAI GPT-4o (chat, vision, streaming) | - |
| Voice | Vapi (browser WebRTC + outbound phone) | 2.5 |
| TTS | ElevenLabs via Vapi (Cassidy voice) | Turbo v2.5 |
| STT | Deepgram via Vapi (Nova-2) | - |
| Scraping | Firecrawl (primary) + Jina Reader (fallback) | - |
| Error Tracking | Sentry | 7.77 |
| Analytics | Google Analytics (G-JQ53W917HT) + Box Office (PostHog via mutaafaziz.com/boxoffice, tag in index.html, events in src/utils/boxoffice.ts) | - |

### Key Design Decisions
1. **All AI calls proxied through Vercel serverless** — API keys never reach the browser
2. **Company customization via URL scraping** — visitors see demos branded to their own company
3. **Voice calls support both browser (WebRTC) and outbound phone** — demo mode falls back to simulated conversation
4. **Session-based caching** — AI responses cached in sessionStorage with 30-min TTL to avoid redundant GPT calls
5. **Prompt engineering for TTS** — all dollar amounts converted to spoken words, addresses expanded, to prevent TTS from reading digits individually

---

## Directory Structure

```
/
├── api/                           # Vercel serverless functions
│   ├── chat.ts                    # OpenAI non-streaming proxy
│   ├── stream.ts                  # OpenAI SSE streaming proxy
│   ├── scrape.ts                  # Firecrawl + Jina web scraper
│   ├── call-summary.ts            # Post-call transcript summarizer
│   ├── vapi-assistant.ts          # Creates Vapi assistant (voice config)
│   ├── vapi-call.ts               # Initiates outbound phone call
│   ├── vapi-call-status.ts        # Polls call status + transcript
│   ├── vapi-call-end.ts           # Terminates active call
│   ├── vapi-status.ts             # Feature-flag: Vapi availability
│   ├── scene.ts                   # hero storyboards (Edge, host=cto|root): GET serves, POST = AI director + publish (admin)
│   └── _scene/                    # board rules + claims (board.ts), narrator/chapters (story.ts), vendored aurora-field
├── src/
│   ├── App.tsx                    # Router + providers
│   ├── main.tsx                   # Entry: Sentry init, React root
│   ├── contexts/DemoContext.tsx    # Company profile (sessionStorage)
│   ├── pages/                     # Route-level page components
│   ├── components/                # UI components (shadcn + custom)
│   ├── data/                      # TypeScript types + pricing data
│   ├── hooks/                     # useVoiceCall, useContent, etc.
│   └── utils/                     # AI pipelines, Vapi client, caching
└── vercel.json                    # SPA rewrites + API routes
```

---

## Key Files Reference

### Voice System (`src/utils/voicePromptGenerator.ts`)
Generates the system prompt for voice negotiations. Converts dollars to spoken words (`spokenDollars`), expands address abbreviations (`expandAddress`), builds a conversational coaching-style prompt with property data, comps, bid range, and negotiation tactics.

### Deal Analyzer Pipeline (`src/utils/agentPipeline.ts`)
Orchestrates 4 sequential GPT-4o calls: Extract property → Generate comps → Analyze deal → Draft seller messages. Supports URL scraping, image OCR, and manual input. All calls use JSON Schema enforcement.

### Voice Call Hook (`src/hooks/useVoiceCall.ts`)
Central state machine for voice calls. Handles three modes: demo (simulated), browser (WebRTC via Vapi SDK), phone (outbound via REST API with 3s polling). Manages transcript, call lifecycle, post-call summary generation, and conversation persistence.

### Vapi Client (`src/utils/vapiClient.ts`)
Wraps the Vapi Web SDK. Provides `initVapi()`, `startPhoneCall()`, `endPhoneCall()`, `pollCallStatus()`, and phone number normalization to E.164 format.

### Demo Context (`src/contexts/DemoContext.tsx`)
React context that stores company profile in sessionStorage. `loadFromUrl()` scrapes a website via `/api/scrape` and extracts company info via GPT-4o. All demo pages are wrapped in `DemoContextProvider`.

### AI Cache (`src/utils/aiCache.ts`)
sessionStorage cache using djb2 hash keys with `dca_deal_` prefix and 30-minute TTL. Wraps both streaming and non-streaming OpenAI calls. Auto-evicts oldest entries on quota exceeded.

---

## Common Tasks

### Running Locally
```bash
npm install
npm run dev          # Starts Vite dev server on port 8080
```

### Building for Production
```bash
npm run build        # Vite production build → dist/
npm run preview      # Preview production build locally
```

### Linting
```bash
npm run lint         # ESLint with React hooks + refresh plugins
```

### Deploying
Push to `main` branch — Vercel auto-deploys. Environment variables must be set in Vercel dashboard.

---

## Known Considerations

1. **Vapi `silenceTimeoutSeconds` has a minimum of ~10s** — setting it lower causes 400 errors on assistant creation
2. **Voice config fields are strict** — `inputMinCharacters`, `inputPunctuationBoundaries`, `useSpeakerBoost` are NOT valid top-level voice fields; chunking settings go inside `chunkPlan`
3. **TTS reads digits individually** — all dollar amounts must be converted to spoken words before reaching the prompt; use `spokenDollars()` and `sanitizeDollars()`
4. **Address abbreviations** — `Dr` is read as "Doctor" by TTS; `expandAddress()` converts to "Drive" etc.
5. **Hash symbol** — `#` is read as "hash" by TTS; the regex `/#\s*(\d+)/g` converts to "unit [number]"
6. **Phone calls require E.164 format** — `normalizePhoneNumber()` in vapiClient handles this
7. **Demo mode activates automatically** when `VAPI_PUBLIC_KEY` is not set — uses simulated conversation
8. **Company name fallback** — when `companyName` is "DigitalCraft AI" (default), the voice prompt and first message skip mentioning it

---

## Environment Variables

### Server-side (Vercel Dashboard)
| Variable | Required | Purpose |
|----------|----------|---------|
| `OPENAI_API_KEY` | Yes | All AI completions |
| `VAPI_API_KEY` | Yes | Vapi server-side calls |
| `VAPI_PUBLIC_KEY` | Yes | Browser SDK initialization |
| `VAPI_PHONE_NUMBER_ID` | No | Outbound phone calls (without this, only browser calls work) |
| `FIRECRAWL_API_KEY` | No | Web scraping (falls back to Jina if absent) |
| `EDGE_CONFIG` | No | Edge Config connection string: both heroes' live storyboards (`/api/scene`, keys `cto` and `root`); without it the bundled defaults play |
| `EDGE_CONFIG_ID` | No | Edge Config id, for publishing storyboards (`POST /api/scene`) |
| `VERCEL_API_TOKEN` | No | Vercel API token with Edge Config write access, for publishing |
| `VERCEL_TEAM_ID` | No | Team id, if the Edge Config belongs to a team |
| `DIRECTOR_TOKEN` | No | Bearer token for `POST /api/scene` (the AI director and publishing) |
| `SCENE_DIRECTOR` | No | `on` lets `/api/scene` ask the AI director for verticals with no trade figure (cached a day) |

### Client-side (`.env`)
| Variable | Required | Purpose |
|----------|----------|---------|
| `VITE_APP_VERSION` | No | Sentry release tag (defaults to `1.0.0`) |
| `VITE_CONTENT_URL` | No | Remote content.json URL |

---

## Testing

No test framework is currently configured. The project relies on manual testing plus the type-check gate. Note: `npm run build` uses Vite + SWC, which transpiles WITHOUT type-checking, so it does NOT catch type errors. Use `npm run typecheck` for that.

```bash
npm run typecheck    # tsc --noEmit catches type errors (SWC build does not)
npm run lint         # ESLint catches code quality issues
npm run build        # Vite production build (transpile only, no type-check)
```

---

## Deployment

- **Platform:** Vercel (auto-deploy on push to `main`)
- **SPA Routing:** `vercel.json` rewrites all non-API routes to `/index.html`
- **API:** Serverless functions in `/api/` directory, auto-deployed by Vercel
- **Function Timeouts:** 10-60 seconds depending on endpoint (set via `export const config = { maxDuration: N }`)

---

## Route Map

| Path | Page | Features |
|------|------|----------|
| `/` | Landing page | Hero, services, pricing, testimonials |
| `/construction` | Construction marketing | Pain points, solutions, pricing tiers |
| `/construction/demo` | Demo hub | Company setup + 5 demo cards |
| `/construction/demo/lead-responder` | AI chatbot | Streaming GPT-4o lead qualification |
| `/construction/demo/estimate` | Estimate tool | Interactive construction cost calculator |
| `/construction/demo/reviews` | Review system | SMS simulation, review dashboard |
| `/construction/demo/property-negotiator` | Deal analyzer | 4-step GPT-4o pipeline, comps, seller outreach |
| `/construction/demo/voice-negotiator` | Voice AI | Live voice negotiation (browser + phone) |
| `/realestate` | Real estate marketing | RE-specific pain points, pricing |
| `/realestate/demo` | RE demo hub | 3 demo cards (deals, voice, leads) |
| `/realestate/demo/*` | Shared demos | Same components as construction demos |

---

## Future Roadmap Ideas

1. Add automated tests (Vitest + Playwright)
2. Events vertical completion (demo hub exists but demos are limited)
3. Coaching panel for live voice calls (component exists, needs integration)
4. CRM integration for lead data export
5. Multi-language voice support
6. Call recording playback in conversation history

---

## Autonomous GTM Agent

This project has an autonomous innovation agent that runs hourly to make conversion-optimized improvements. See [AGENT.md](./AGENT.md) for the prioritized backlog and agent instructions.

- The agent tracks progress by checking off items in AGENT.md
- Commit messages from the agent follow the format: `gtm(TASK-ID): description`
- Safety: every commit must pass `npm run build`, agent never touches `/api/` or dependencies

---

## v3 overhaul (beta, 2026-11-11)

The site-wide redesign after mutaafaziz.com's Mission Control lives on the **`beta` branch**, served at
**beta.digitalcraftai.com** (root) and **cto-beta.digitalcraftai.com** (CTO) via Vercel branch domains.
`main` (digitalcraftai.com) took it on 2026-12-03 (PR #362). Tag `legacy-v1-2026-11-11` = the site before.

- **Theme (daylight, 2026-11-12, owner: "too dark, show the customer's outcome, less text"):** light pages, no `html.dark`. Warm paper `#F6F4EF`, white `.v3-card`s, deep aurora `#0B7D5E` accent, copper for the CTO site. Tailwind `night-*`/`aurora` are CSS variables set in `src/v3/v3.css` (`--v3-*`); `gray/slate/zinc/neutral` = the cool gray scale, `purple/violet/indigo/fuchsia` = aurora (tailwind.config.ts). The only dark surface on the landings is the storyboard window (StageWindow) and the closing CTA.
- **Landing rule (keynote, owner bar = "Apple and Tesla standards"):** white pages, Apple greys, one idea per screen, huge centered type (`.k-hero`, `.k-h2`, `.k-giant`), pill buttons (`.k-pill`), a product shot (`src/v3/PhoneDemo.tsx`, labelled an illustration), the visitor's own numbers (`src/v3/Savings.tsx`). No dashboards, no mono eyebrows, few words.
- **Landings:** `src/v3/Home3.tsx` (root), `src/v3/Cto3.tsx` (CTO). Old ones at `/?v=2`. Numbers on the deck must be real (counted from `src/data/demoCatalog.ts`, or existing client outcomes in `src/data/ctoCopy.ts`).
- **Chrome (once, in App):** `src/v3/Chrome.tsx` = phone dock, TrySheet (`openTry()` → `/<vertical>/demo?site=`), PwaBar (`?go=try|book|install|demos|<vertical>`), BetaBadge.
- **Installable app:** `public/app.webmanifest`, `public/app-cto.webmanifest` (swapped in by `src/v3/pwa.ts` on cto hosts), `public/sw.js` (network-first; never /api; bump VERSION on caching changes), `public/offline.html`, icons via `node scripts/pwa-icons.mjs`. `/share` is the share target.
- **iPhone Duo / foldables:** `src/v3/fold.ts` → `html[data-fold=phone|tablet|desktop|open|table]`, `--v3-hinge-l/-w`. Test with `?duo` (wide window) or `?fold=open`.
- **Beta hosts:** noindex (vercel.json header + meta), no GA/pixel/Ads, Sentry env `beta`. `isBetaHost()` in `src/utils/beta.ts`; `?beta` fakes it.
- **Templates:** industry pages = `src/v3/IndustryLanding.tsx` + `src/data/industryKeynote.ts` (FAQ JSON-LD built from the same data via `faqSchema`); demo hubs = `src/v3/DemoHubKeynote.tsx`; ai-for SEO pages = `src/v3/SeoLanding.tsx`.
- **Industry demo tools:** estimators, schedulers and voice follow-ups for non-construction verticals render `src/pages/shared/{QuoteBuilder,AppointmentScheduler,VoiceFollowUp}.tsx`, with content per vertical in `src/data/demoProfiles.ts` (they used to borrow the construction calculator, events proposal and property negotiator).
- **Chat demos:** every vertical's chat route renders `src/pages/construction/LeadResponder.tsx`; what it says (greeting, services, ballpark prices, guard rails, lead-panel labels) comes from `src/data/chatProfiles.ts`.
- **Duo open below the hero:** `.k-spread` (two pages straddling the hinge), `.k-wide`, `.k-pane-l`, `.k-pane-r`, `.k-spread-card` in `src/v3/v3.css`. No text crosses the hinge.
- **The offer (owner, 2026-12-03):** we set up the AI automations, then a retainer: $500 (Core, one automation) or $1,000 (Full) a month, or a share of what we save them (no % published; agreed on the call). Setup is included in the first month, 90-day minimum, then month to month. Single source: `src/data/offer.ts` (+ cards in `src/v3/Offer.tsx`); home, industry pages, Savings calculator, FAQs, compare pages and the Product JSON-LD read it. The legacy `/?v=2` home still shows content.json's old MVP/tiers.
- **Aurora (2026-12-03, owner: "more three.js and aurora-field inspired design"):** `src/v3/Aurora.tsx` = `<Aurora tone=dark|light accent=aurora|copper>` (a CSS glow at once; three.js curtains + drifting motes from `src/v3/aurora/scene.ts` load lazily when on screen and idle, pause off screen; none with reduced motion/Save-Data/no WebGL), `AuroraLoader` (mark in a turning ring) and `RouteLoader` (keep it under ~500 chars of markup: ~90 e2e specs read `#root` > 500 as "rendered"). Used on the dark closes (home, industry, ai-for, demo hubs, CTO in copper), the home pricing (light), the try sheet header, the Demos dropdown, and the demo-hub "Reading your website" loader. The budget script fails if the three.js chunk is ever preloaded.
- **Performance + resilience (2026-11-18):** critical-path JS budget 120 KB gz, enforced by `scripts/check-bundle-budget.mjs` in CI (was ~370 KB). Only React gets a manual vendor chunk (vite.config.ts says why). Landings, toasts and Sentry are lazy; `src/utils/sentry.ts` is a queueing facade that loads the SDK 4s after load (or on the first error). Routes use `lazyRoute` + `RouteBoundary` from `src/v3/Resilience.tsx` (stale-chunk reload, per-route error screen). `/assets/*` is immutable.
- **API guard:** every Node function is wrapped in `guard()` from `api/_lib/guard.ts` (methods, origin allowlist, body caps, per-instance rate limits, upstream timeouts, one JSON log line per request, `x-request-id`, `Server-Timing`). Phone calls are NANP-only (`api/_lib/phone.ts`). Never add a non-underscore file to `api/` (function cap). `/api/health` → `vapi-status?full=1`.
- **Monitoring:** `.github/workflows/synthetic.yml` probes beta + prod every 30 min (pages, health, the chat proxy staying closed).
- **Live (2026-12-03):** PR #362 merged; v3 is digitalcraftai.com. **The previous site** is frozen on branch `classic` (main at a2a52c6 + a noindex header and a "Switch to the new site" pill in index.html) at **classic.digitalcraftai.com** / **cto-classic.digitalcraftai.com** (Vercel branch domains). The new site links there from the footer ("Previous site") and the beta badge (`classicUrl()` in `src/utils/beta.ts`), and `?classic` on any page redirects to the same page there (vercel.json `redirects`). Don't merge main into `classic`. Instant full rollback: promote the last pre-v3 production deployment `dpl_DSJWqPqS1Ywn498WKkSg1rPREC6C` (`vercel promote` or Vercel dashboard, Instant Rollback).
- **Vercel protection must stay OFF (`ssoProtection: null`).** Standard (`all_except_custom_domains`) still covers branch domains (they're previews, not production custom domains): beta./cto-beta./classic./cto-classic. then bounce through vercel.com/sso-api and browsers fail with "too many redirects" (2026-11-12).
- **Navbar + CTA (2026-12-03, owner: "navbar is not good, cta is not attractive"):** the bar is a floating glass island (`.k-bar`, mark in a dark app-icon tile, `.k-bar-link` pills); the primary action is `.k-cta` (lit aurora gradient, glint on hover, arrow in a well, `CtaFace` in `src/v3/Cta.tsx`) and the website field is one `.k-try` capsule with a turning aurora edge. `.k-cta`/`.k-bar-link` set `display`, so hide them with `!hidden sm:!inline-flex`, not `hidden`.
