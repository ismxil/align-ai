# Align AI

**One design. One shared understanding.**

Align AI helps product designers translate a product interface into role-specific documentation for the rest of the team. Upload a product design screenshot, describe the problem and objective, and Align AI produces one shared, editable interpretation of the design — then generates tailored documentation from that single interpretation for Product, Engineering, Marketing, and QA.

Align AI is not a design generator. It does not create interfaces or replace designers. It is a translation and alignment layer between design and the organisation.

## Demo flow

```
Landing → Upload & context → Analysing → Review interpretation → Generating → Alignment pack
```

1. **Landing** (`/`) — product pitch, "Analyse a design" and "View example" CTAs.
2. **Upload and context** (`/new`) — drag-and-drop a screenshot (PNG/JPG/WEBP, up to 8 MB), describe the feature, product type, user problem, objective, and select the teams involved. A bundled "Payment tracking" example is available for a reliable demo.
3. **Analysing** — a deliberate multi-step progress sequence while the design is analysed.
4. **Review interpretation** (`/review`) — the shared interpretation of the design (screen type, primary goal/action, visible components, assumptions, open questions), each item labelled **Observed**, **Inferred**, or **Requires confirmation**. Key fields are editable before you continue.
5. **Generating** — progress sequence for the selected roles.
6. **Alignment pack** (`/pack`) — an Overview tab plus a tab per selected role (Product, Engineering, Marketing, QA), all derived from the same approved interpretation so they never contradict each other. Copy any section, refine a role's output (regenerate/shorten/expand), or export the whole pack as Markdown.

The project's current state is kept in React context and mirrored to `localStorage` (`align-ai-project-v1`) so a refresh doesn't lose your progress. Corrupted or missing storage is handled gracefully.

## Technology

- Next.js (App Router) + TypeScript + React
- Tailwind CSS v4
- Official `openai` JavaScript SDK — Responses API (`responses.parse`) with Zod-backed structured outputs (`zodTextFormat`)
- Zod for schema validation (request payloads, model output, and derived TypeScript types)
- Lucide icons
- Vitest for unit tests
- No auth, no database, no state-management library

## Local setup

```bash
npm install
cp .env.example .env.local   # optional — see Environment variables below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The full journey works immediately, without any environment variables, in **mock/demo mode**.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `OPENAI_API_KEY` | No | Enables real analysis/generation via OpenAI. Without it, the app runs entirely in mock mode. |
| `OPENAI_MODEL` | No | Model used for analysis and generation. Must support vision input and structured outputs. Defaults to `gpt-4o-mini`. |
| `NEXT_PUBLIC_DEMO_MODE` | No | Set to `true` to force mock mode even when `OPENAI_API_KEY` is set — useful for a reliable live demo. |

The API key is only ever read server-side inside route handlers and is never sent to the browser.

## How mock mode works

Mock mode activates automatically when `OPENAI_API_KEY` is missing, when `NEXT_PUBLIC_DEMO_MODE=true`, or when a live request fails and you choose **"Continue with demo output"**. In mock mode:

- The bundled "Payment tracking" example returns a rich, hand-crafted interpretation and alignment pack.
- A custom upload returns a polished, context-aware generic interpretation and pack built from the feature name, problem, and objective you entered — never lorem-ipsum placeholder text.
- Requests still simulate a short network delay so the progress states are visible.
- A discreet "Demo data" badge appears on the review and pack screens whenever the content shown is mock data.

## Running checks

```bash
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm run test        # Vitest unit tests
npm run build        # Production build
```

## Project structure

```
app/
  page.tsx                landing
  new/page.tsx             upload + context + analysing state
  review/page.tsx          interpretation review/edit
  pack/page.tsx            alignment pack workspace
  api/
    analyse-design/route.ts
    generate-pack/route.ts
    refine-section/route.ts

components/align/          reusable UI (header, dropzone, forms, tabs, badges, outputs/…)

lib/
  schemas.ts               Zod schemas + inferred types
  types.ts                 project/role/status types
  prompts.ts               system prompts for both AI stages
  openai.ts                OpenAI Responses API integration
  demo-data.ts             mock interpretation/pack generators
  project-store.ts         reducer + guarded localStorage persistence
  project-context.tsx      React context wrapping the store
  export-markdown.ts       alignment pack → Markdown
  image-utils.ts           client-side file validation helpers
  api-client.ts            fetch wrappers + offline demo fallbacks

public/
  example-payment-tracking.png   bundled example screenshot (generated locally, no third-party assets)
```

## Current limitations

- Analyses screenshots, not native Figma files.
- Does not inspect hidden interaction logic behind a design.
- Does not verify implementation feasibility.
- Does not guarantee accessibility compliance — accessibility notes in the output are AI-inferred, not audited.
- Does not verify marketing claims — unsupported claims are flagged, not validated.
- Does not persist projects to a remote database; state lives in `localStorage` only.
- Does not include authentication.
- All output is AI inference and requires human review before use.

## Future opportunities

Not implemented in this prototype, but natural next steps: a Figma plugin, multi-screen journey analysis, design version comparison, Notion/Linear/Slack publishing integrations, design-system validation, analytics event generation, organisation-specific knowledge, and collaborative editing.
