# Build Align AI — Hackathon Demo

You are responsible for designing and developing a complete, polished, locally runnable hackathon demo called **Align AI**.

Work autonomously. Inspect the repository before making changes, preserve any useful existing setup, and make reasonable implementation decisions without waiting for approval.

Do not only create an implementation plan. Build the application.

---

# 1. Product concept

Align AI helps product designers translate a product interface into role-specific documentation for the rest of the team.

A user uploads a product design screenshot, explains the problem and objective, and selects the teams involved.

The application analyses the design and creates one shared interpretation of it. After the user reviews that interpretation, Align AI generates tailored outputs for:

- Product
- Engineering
- Marketing
- Quality assurance

The core idea is:

> One design becomes one shared understanding, translated for every team responsible for bringing it to market.

Align AI is not a design generator. It does not create interfaces or replace designers.

It is a translation and alignment layer between design and the organisation.

---

# 2. Product problem

Product designs rarely explain themselves.

After creating a screen, designers still have to communicate it through:

- Product requirement documents
- Engineering handoffs
- Meetings
- Slack messages
- Marketing briefs
- QA checklists
- Release notes
- Stakeholder presentations

Each team needs different information and may interpret the same screen differently.

This creates fragmented documentation, repetitive explanations, incorrect assumptions, implementation gaps, and inconsistent customer messaging.

Align AI should reduce this communication burden.

---

# 3. Demo objective

Create a credible end-to-end prototype that demonstrates this transformation:

```text
Product design screenshot
        ↓
Shared design interpretation
        ↓
Product documentation
Engineering handoff
Marketing brief
QA test scenarios
```

The application should feel complete enough to demonstrate live at a hackathon.

It must work well even without a configured OpenAI API key by falling back to high-quality mock data.

The user should be able to complete the main experience without signing in.

---

# 4. Required technology

Use:

- Next.js with the App Router
- TypeScript
- Tailwind CSS
- React
- Official OpenAI JavaScript SDK
- Zod for validation and schemas
- Lucide icons
- Local browser state for the current project

Use the repository’s existing package manager if one is already configured.

Do not add:

- Authentication
- A database
- Billing
- Supabase
- A complicated state-management library
- A full component framework unless already installed
- Unnecessary dependencies

Use server-side route handlers for OpenAI requests. Never expose the API key to the client.

Use the current OpenAI Responses API rather than legacy assistants or chat-completions implementations.

Read the model from:

```env
OPENAI_MODEL=
```

Provide a sensible default in code, but do not make the application dependent on a hardcoded model name.

Use:

```env
OPENAI_API_KEY=
OPENAI_MODEL=
```

Create an `.env.example` file.

---

# 5. Application name and messaging

## Name

**Align AI**

## Primary tagline

**One design. One shared understanding.**

## Supporting message

Upload a product design and generate aligned documentation for product, engineering, marketing, and QA.

## Primary CTA

**Analyse a design**

Use British English throughout the interface:

- Analyse, not Analyze
- Organisation, not Organization
- Behaviour, not Behavior

---

# 6. Main user journey

Implement the following application states:

```text
Landing
  ↓
Upload and context
  ↓
Analysing
  ↓
Review interpretation
  ↓
Generating alignment pack
  ↓
Alignment pack
```

This may be implemented as separate routes or as a controlled multi-step application.

Prefer routes if they improve browser navigation and maintainability.

Suggested routes:

```text
/
 /new
 /review
 /pack
```

The current project data may be stored in React context plus localStorage so refreshing does not immediately destroy the demo.

Guard against corrupted or missing localStorage data.

---

# 7. Screen 1 — Landing page

Create a refined landing page that communicates the product quickly.

## Header

Left:

- Align AI wordmark

Right:

- “How it works” anchor
- “Try the demo” button

Do not add pricing, login, navigation clutter, or fake company links.

## Hero

Eyebrow:

**DESIGN INTELLIGENCE FOR PRODUCT TEAMS**

Heading:

**One design. One shared understanding.**

Body:

> Upload a product design and turn it into clear, role-specific documentation for everyone bringing it to market.

Primary CTA:

**Analyse a design**

Secondary CTA:

**View example**

The primary CTA opens the new-project flow.

The secondary CTA loads a prepared demo project or jumps to an example transformation.

## Transformation visual

Create a visual workflow showing:

```text
Design
→
Shared interpretation
→
Product
Engineering
Marketing
QA
```

This should look like a real product interface, not a generic marketing illustration.

## Problem section

Use concise copy:

Heading:

**The design is shared. The understanding is not.**

Explain that designers repeatedly translate the same work for different teams and that important context becomes fragmented.

Use three compact problems:

- Decisions become assumptions
- Handoffs lose intent
- Teams communicate different stories

## Product explanation

Show three steps:

1. Upload the interface
2. Confirm what the AI understands
3. Generate the alignment pack

## Final CTA

Heading:

**Give every team the context they need.**

Button:

**Create an alignment pack**

---

# 8. Screen 2 — Upload and product context

Build a focused two-column workspace on desktop and a single-column layout on mobile.

## Left column

### Upload area

Support:

- PNG
- JPG
- JPEG
- WEBP

Set a reasonable file-size limit such as 8 MB.

Provide:

- Drag-and-drop
- File selection
- Image preview
- Replace image
- Remove image
- File validation
- Clear error messages

The preview should preserve the screenshot’s aspect ratio and remain contained within the panel.

## Right column

Create a form with:

### Feature name

Required.

Placeholder:

> Faster checkout

### Product type

Required select or combobox.

Options:

- Financial product
- E-commerce
- SaaS
- Marketplace
- Healthcare
- Travel
- Internal tool
- Other

### User problem

Required textarea.

Helper text:

> What is making the current experience difficult for the user?

### Product objective

Required textarea.

Helper text:

> What should this experience help the business or user achieve?

### Additional context

Optional textarea.

Helper text:

> Add constraints, intended behaviour, customer information, or anything the design alone cannot explain.

### Team selection

All four selected by default:

- Product
- Engineering
- Marketing
- QA

Use accessible checkboxes.

## Primary action

Button:

**Analyse design**

Disable it until all required information and an image are present.

Show validation near the relevant field.

## Example project action

Include a subtle action:

**Use example project**

This should populate the form and load a bundled sample design or a locally generated example image.

The demo must not depend on a third-party image URL.

---

# 9. Example project

Create one prepared example project for reliable demonstration.

Use a financial-product scenario.

## Feature name

**Payment tracking**

## Product type

**Financial product**

## User problem

Freelancers receiving international payments do not know where their payment is or when the money will arrive.

## Product objective

Help customers understand payment progress, expected settlement time, and any action required from them.

## Additional context

The experience covers initiated, processing, delayed, completed, and failed payment states. Customers should be able to view payment details and contact support when a transfer is delayed.

## Example interface

Create a realistic sample screenshot or in-product mock interface that contains:

- Payment amount
- Recipient
- Current status
- Progress timeline
- Estimated arrival
- Payment method
- Reference number
- View details action
- Contact support action

The example should be visually polished enough to demonstrate the AI analysis.

You may build the sample as an HTML/CSS interface and export or render it within the product rather than using copyrighted external assets.

---

# 10. Analysing state

After submission, show a deliberate analysis experience rather than an indefinite spinner.

Use these progress messages:

1. Reading the interface
2. Identifying the user journey
3. Separating evidence from assumptions
4. Preparing the design interpretation

Show the uploaded screenshot beside or above the progress state.

Do not fake an exact percentage.

The state should also be accessible through an `aria-live` region.

If the request fails:

- Explain the failure clearly
- Preserve the form and uploaded image
- Provide “Try again”
- Provide “Continue with demo output”

---

# 11. Screen 3 — Review interpretation

This is an essential part of the product.

The user must review what Align AI believes the design means before role-specific documents are generated.

## Layout

Desktop:

- Large screenshot preview on the left
- Interpretation panel on the right

Mobile:

- Screenshot above interpretation

## Interpretation content

Display:

### Screen type

Example:

> Payment tracking detail

### Primary user goal

Example:

> Understand the current status of an incoming payment and when it should arrive.

### Primary action

Example:

> Review payment progress

### Secondary actions

List likely secondary actions.

### Visible components

List the interface elements recognised in the screenshot.

### Information hierarchy

Explain the apparent order of importance in the interface.

### Potential states

List states suggested by the design and supplied context.

### Accessibility observations

Only provide observations that can reasonably be derived from the image.

### Assumptions

List inferred behaviour that is not confirmed.

### Open questions

List important information the team should confirm.

## Evidence classification

Every meaningful interpretation item must include one of these labels:

### Observed

Directly visible in the screenshot or explicitly provided by the user.

### Inferred

A reasonable interpretation based on the screenshot and supplied context.

### Requires confirmation

Information that cannot be safely established.

Use badges consistently.

Do not use colour alone to communicate the label. Include text and, optionally, an icon.

## Editing

Allow the user to edit:

- Screen type
- User goal
- Primary action
- Assumptions
- Open questions

Simple inline inputs or an edit panel are sufficient.

The user does not need to edit every observed component.

## Actions

Secondary:

**Back to context**

Primary:

**Confirm and generate**

---

# 12. Generating state

After confirmation, show:

1. Creating shared product context
2. Preparing engineering handoff
3. Translating customer value
4. Building QA scenarios
5. Finalising alignment pack

Only show steps for selected teams.

Provide graceful failure recovery.

---

# 13. Screen 4 — Alignment pack

Create a professional product workspace.

## Header

Show:

- Feature name
- Small design thumbnail
- Product type
- Generation status
- “New analysis” action
- “Export” action

## Shared summary

At the top, include:

- Feature summary
- User problem
- User goal
- Product objective
- Primary action
- Open-question count

## Tabs

Use:

- Overview
- Product
- Engineering
- Marketing
- QA

Only show role tabs selected by the user.

Tabs must be keyboard accessible.

Do not render one enormous wall of text.

Use clear sections, cards, lists, tables, and callouts.

---

# 14. Overview output

Display:

## Feature summary

A concise description of the feature.

## User problem

## User goal

## Product objective

## Primary action

## Design rationale

Explain the likely reasoning behind layout, hierarchy, content, and action priority.

## Important assumptions

Show evidence labels.

## Open questions

Show questions that should be resolved before production.

---

# 15. Product output

Display:

## Problem statement

## Feature objective

## User story

Use:

> As a [user], I want to [action], so that I can [outcome].

## Functional requirements

## Non-functional requirements

## Acceptance criteria

Use testable statements.

## Risks

## Dependencies

## Suggested success metrics

Possible metric types:

- Task completion
- Feature adoption
- Drop-off
- Error rate
- Support contacts
- Time to resolution
- Customer comprehension

Do not invent current metric values.

---

# 16. Engineering output

Display:

## Implementation summary

## Interface components

For each component, include:

- Name
- Purpose
- Important behaviour
- Evidence type

## Interaction behaviour

## Required interface states

Possible states include:

- Default
- Hover
- Focus
- Loading
- Success
- Error
- Disabled
- Empty

Only include states that are relevant.

## Validation rules

## Responsive considerations

## Data requirements

## Potential dependencies

## Accessibility implementation notes

## Engineering questions

Never present an inferred API, database rule, event, or business rule as confirmed.

---

# 17. Marketing output

Display:

## Customer-facing feature description

## Primary value proposition

## Customer benefits

## Positioning statement

## Announcement headline

## Short product announcement

## In-app announcement

## Social copy

## Email introduction

## Claims requiring validation

This last section is essential.

Flag unsupported claims involving words such as:

- Faster
- Safer
- Instant
- Guaranteed
- Cheaper
- Best
- Reduces
- Increases

Do not fabricate evidence or performance improvements.

---

# 18. QA output

Display:

## Primary test objective

## Test cases

Render test cases in a readable structure.

Each test case should contain:

- Category
- Scenario
- Preconditions, when applicable
- Action
- Expected result
- Evidence type

Include categories such as:

- Happy path
- Interaction
- Validation
- Error handling
- Responsive behaviour
- Accessibility
- Content
- Edge cases

Provide a copy action for an individual test and for the entire QA section.

---

# 19. Actions and interactions

Implement:

- Copy individual section
- Copy full role output
- Export entire pack as Markdown
- Regenerate one role
- Shorten one role
- Add detail to one role
- Return to the interpretation
- Start a new analysis

For regeneration controls, a compact menu is acceptable.

When calling the API for a role refinement, preserve the approved shared interpretation so the output remains aligned.

Use visible feedback such as:

- Copied
- Exported
- Regenerated
- Unable to generate

Do not rely on alert dialogs.

---

# 20. OpenAI workflow

Use two distinct AI stages.

## Stage 1 — Design interpretation

Input:

- Uploaded image
- Feature name
- Product type
- User problem
- Product objective
- Additional context

Output:

A structured interpretation of the interface.

The user reviews and edits this result.

## Stage 2 — Role translation

Input:

- Approved interpretation
- Original product context
- Selected teams

Output:

A structured alignment pack.

All role outputs must be based on the same approved interpretation.

Do not independently reanalyse the design for every department. That may create contradictions.

---

# 21. API routes

Implement:

```text
POST /api/analyse-design
POST /api/generate-pack
POST /api/refine-section
```

Use `analyse` in the route name to match British English.

## `/api/analyse-design`

Accept multipart form data containing:

- Image
- Feature name
- Product type
- User problem
- Product objective
- Additional context

Responsibilities:

- Validate file type and size
- Convert image to the format required by the OpenAI SDK
- Send image and context to the model
- Request schema-constrained structured output
- Validate the returned data with Zod
- Return safe errors

## `/api/generate-pack`

Accept JSON containing:

- Product context
- Approved interpretation
- Selected roles

Responsibilities:

- Generate all selected role outputs from the same context
- Use schema-constrained output
- Validate the result
- Return only requested roles

## `/api/refine-section`

Accept:

- Existing product context
- Approved interpretation
- Current role output
- Role
- Instruction: regenerate, shorten, or expand

Responsibilities:

- Update only the requested role
- Preserve facts and shared interpretation
- Return the role schema

---

# 22. AI trust rules

The AI must distinguish:

```ts
type EvidenceType =
  | "observed"
  | "inferred"
  | "requires_confirmation";
```

Use the following meaning:

## Observed

Directly visible in the uploaded design or explicitly stated by the user.

## Inferred

A reasonable interpretation based on the interface and context.

## Requires confirmation

A detail that cannot be confirmed from available evidence.

The system must never:

- Invent functionality
- Invent API behaviour
- Invent technical constraints
- Invent analytics performance
- Invent legal or regulatory compliance
- Invent accessibility compliance
- Invent business results
- Treat inferred content as fact
- Describe missing interface states as visibly present
- Claim that a redesign improves a metric without evidence

Open questions are a positive output, not a failure.

---

# 23. System prompt for design interpretation

Use a system instruction based on the following:

```text
You are Align AI, a cross-functional product alignment assistant.

Your task is to analyse a product interface image together with context supplied by a designer.

Identify the interface’s apparent purpose, information hierarchy, visible components, user actions, potential states, accessibility observations, assumptions, and unresolved questions.

Treat the supplied product context as the primary source of truth.

For every meaningful statement, distinguish between:
- observed: directly visible in the image or explicitly provided
- inferred: a reasonable interpretation
- requires_confirmation: cannot be safely established

Never invent hidden behaviour, business rules, technical architecture, performance results, legal claims, or accessibility compliance.

Be concise, specific, and useful to a multidisciplinary product team.

Return only data matching the provided schema.
```

---

# 24. System prompt for alignment-pack generation

Use a system instruction based on:

```text
You are Align AI, a cross-functional product alignment assistant.

Generate role-specific documentation for product, engineering, marketing, and quality assurance teams using an approved shared interpretation of a product design.

The approved interpretation and supplied product context are the source of truth.

All departments must describe the same product behaviour and objective. Do not introduce contradictions between outputs.

Clearly distinguish observed information, reasonable inference, and items requiring confirmation.

Do not invent technical requirements, APIs, validation rules, measurable benefits, legal claims, performance improvements, or business results.

Marketing claims that lack supporting evidence must be listed under claims requiring validation.

Engineering assumptions must be listed as questions or unconfirmed dependencies.

QA scenarios may test inferred behaviour, but they must be labelled accordingly.

Produce concise, actionable documentation and return only data matching the provided schema.
```

---

# 25. Suggested TypeScript types

Create proper Zod schemas and infer the TypeScript types from them.

Start from this model and expand it where needed.

```ts
export const evidenceTypeSchema = z.enum([
  "observed",
  "inferred",
  "requires_confirmation",
]);

export type EvidenceType = z.infer<typeof evidenceTypeSchema>;

export const insightSchema = z.object({
  statement: z.string(),
  evidenceType: evidenceTypeSchema,
});

export const productContextSchema = z.object({
  featureName: z.string().min(1),
  productType: z.string().min(1),
  userProblem: z.string().min(1),
  productObjective: z.string().min(1),
  additionalContext: z.string().optional(),
});

export const designInterpretationSchema = z.object({
  screenType: insightSchema,
  primaryUserGoal: insightSchema,
  primaryAction: insightSchema,
  secondaryActions: z.array(insightSchema),
  visibleComponents: z.array(
    z.object({
      name: z.string(),
      purpose: z.string(),
      evidenceType: evidenceTypeSchema,
    })
  ),
  informationHierarchy: z.array(insightSchema),
  potentialStates: z.array(insightSchema),
  accessibilityObservations: z.array(insightSchema),
  assumptions: z.array(insightSchema),
  openQuestions: z.array(z.string()),
});
```

Create separate schemas for:

- Overview output
- Product output
- Engineering output
- Marketing output
- QA output
- Complete alignment pack

Avoid making every value an unstructured string.

Prefer arrays of structured objects where the UI benefits from them.

---

# 26. Suggested project state

Use a project model similar to:

```ts
type Role = "product" | "engineering" | "marketing" | "qa";

type ProjectStatus =
  | "draft"
  | "analysing"
  | "review"
  | "generating"
  | "complete"
  | "error";

type AlignProject = {
  id: string;
  context: ProductContext;
  selectedRoles: Role[];
  imageDataUrl?: string;
  interpretation?: DesignInterpretation;
  alignmentPack?: AlignmentPack;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
};
```

Use a versioned localStorage key, for example:

```text
align-ai-project-v1
```

Do not store the API key.

---

# 27. Mock mode

The application must support mock mode.

Mock mode activates when:

- `OPENAI_API_KEY` is missing
- The API request fails and the user chooses demo output
- A development mock environment variable is enabled

Create:

```env
NEXT_PUBLIC_DEMO_MODE=
```

Mock mode must:

- Preserve the complete user flow
- Simulate short network delays
- Return polished, realistic content
- Use the example project details when the example is selected
- Generate reasonable generic output for a custom upload
- Display a discreet “Demo data” badge

Do not make the mock content feel like placeholder lorem ipsum.

---

# 28. Visual direction

The product should feel like a high-quality modern B2B product for designers and product teams.

Use:

- Calm, editorial layout
- Strong typography
- Spacious composition
- Subtle borders
- Restrained surfaces
- High information clarity
- One accent colour
- Light mode as the primary experience
- Responsive design

Avoid:

- Purple AI gradients
- Excessive glassmorphism
- Neon glows
- Floating decorative blobs
- Cartoon robots
- Generic AI sparkles everywhere
- Oversized border radii
- Excessive shadows
- Dense dashboard styling
- Fake charts
- Unnecessary sidebars

The interface should resemble a thoughtful design-review and documentation workspace rather than a generic AI chatbot.

## Colour direction

Use mostly:

- Warm white or neutral background
- Near-black text
- Quiet grey borders and secondary text
- One confident accent, such as deep blue or cobalt

Ensure accessible contrast.

## Typography

Use a high-quality sans-serif already available through the project or a sensible system stack.

Create a clear hierarchy:

- Strong display heading on landing
- Compact product headings inside the workspace
- Comfortable body copy
- Monospaced treatment only where useful for technical content

## Components

Create reusable components for:

- App header
- Upload dropzone
- Context form
- Role selector
- Progress sequence
- Screenshot panel
- Evidence badge
- Interpretation section
- Workspace tabs
- Output section
- Copy button
- Empty state
- Error state
- Export menu

---

# 29. Accessibility

Meet the following baseline:

- Semantic HTML
- Keyboard-operable controls
- Visible focus states
- Proper form labels
- Accessible tabs
- `aria-live` for dynamic generation states
- Buttons must have descriptive names
- Evidence status must not rely only on colour
- Sufficient colour contrast
- Helpful validation messages
- Logical heading order
- Alternative text for the uploaded preview

Do not claim full WCAG compliance unless it is actually audited.

---

# 30. Responsive behaviour

Support:

- Desktop
- Tablet
- Mobile down to approximately 320 px

Requirements:

- Two-column screens become one column
- Tabs remain usable on small screens
- Screenshot previews do not overflow
- Long role output wraps correctly
- Actions remain reachable
- No horizontal page scrolling
- Tables should become stacked test-case cards on small screens when necessary

---

# 31. Export behaviour

Implement Markdown export.

The exported file name should follow:

```text
align-ai-[feature-slug]-alignment-pack.md
```

The Markdown document should contain:

1. Feature context
2. Approved design interpretation
3. Overview
4. Product output
5. Engineering output
6. Marketing output
7. QA output
8. Assumptions and open questions

Only include selected roles.

Also implement copy-to-clipboard for individual sections.

Handle clipboard failures gracefully.

---

# 32. Loading and error behaviour

Provide polished states for:

- Image processing
- Design analysis
- Pack generation
- Section regeneration
- Invalid image
- Oversized file
- Missing form data
- Invalid model output
- OpenAI request failure
- Missing API key
- Browser storage failure

Errors should explain what the user can do next.

Never discard completed work because one role fails.

Where practical, return partial successful outputs and show which section needs retrying.

---

# 33. Security and privacy baseline

For the demo:

- Keep OpenAI requests server-side
- Do not log full uploaded images
- Do not log API keys
- Validate file MIME type and size
- Validate all request payloads
- Validate model responses
- Avoid rendering untrusted HTML
- Render generated content as text
- Do not use `dangerouslySetInnerHTML`
- Do not permanently upload files to third-party storage
- Do not claim enterprise privacy guarantees

Add a small message near upload:

> Your design is processed for this analysis and is not stored by this demo.

Only include this statement if the implementation actually avoids persistent server storage.

---

# 34. Repository structure

Use a clear structure such as:

```text
app/
  page.tsx
  new/
    page.tsx
  review/
    page.tsx
  pack/
    page.tsx
  api/
    analyse-design/
      route.ts
    generate-pack/
      route.ts
    refine-section/
      route.ts

components/
  align/
    app-header.tsx
    upload-dropzone.tsx
    context-form.tsx
    role-selector.tsx
    progress-sequence.tsx
    screenshot-panel.tsx
    evidence-badge.tsx
    interpretation-panel.tsx
    output-section.tsx
    pack-tabs.tsx
    copy-button.tsx

lib/
  openai.ts
  prompts.ts
  schemas.ts
  types.ts
  project-store.ts
  export-markdown.ts
  demo-data.ts
  image-utils.ts

public/
  example-payment-tracking.png
```

Adapt this to the existing repository rather than duplicating patterns unnecessarily.

---

# 35. Development sequence

Work in this order:

## Step 1

Inspect the repository and identify:

- Existing framework
- Package manager
- Existing styles
- Existing reusable components
- Existing environment configuration

## Step 2

Create the schemas, types, mock data, and project-state model.

## Step 3

Build the complete interface with mock responses.

The full user journey must work before the OpenAI integration is added.

## Step 4

Implement image upload, preview, validation, and local project persistence.

## Step 5

Implement `/api/analyse-design` using the official OpenAI SDK, image input, and structured output.

## Step 6

Implement `/api/generate-pack`.

## Step 7

Implement section refinement and Markdown export.

## Step 8

Polish loading, empty, error, accessibility, and responsive states.

## Step 9

Run all available checks and fix failures.

---

# 36. Acceptance criteria

The build is complete when all of the following are true.

## Core journey

- The user can open the landing page.
- The user can start a new analysis.
- The user can upload a supported image.
- The user can complete the product-context form.
- The user can select team roles.
- The user can submit the design for analysis.
- The user can review and edit the interpretation.
- The user can confirm the interpretation.
- The user can view a generated alignment pack.
- The user can navigate between selected role tabs.
- The user can copy output.
- The user can export Markdown.
- The user can start another analysis.

## AI behaviour

- Image and text context are used together.
- Model responses are structured.
- Model responses are validated.
- Evidence labels are included.
- Unsupported claims are identified.
- Outputs across roles use one shared interpretation.
- Missing API credentials do not break the demo.

## Product quality

- The application is responsive.
- The application is keyboard usable.
- Empty, loading, and error states are present.
- No major console errors occur.
- No API key is exposed to the browser.
- The interface is visually polished.
- The example project can be demonstrated reliably.

---

# 37. Testing

Add focused tests where the repository supports them.

At minimum test:

- Zod schema validation
- Markdown export formatting
- Role filtering
- File-type validation
- File-size validation
- Project local-storage parsing
- Demo fallback selection

Also manually verify:

- Landing-to-pack flow
- Custom upload
- Example project
- Missing API key
- Failed API request
- Mobile layout
- Keyboard tab navigation
- Markdown download

---

# 38. Final verification

Before considering the task finished:

1. Install dependencies.
2. Run the development build.
3. Run linting.
4. Run type checking.
5. Run tests.
6. Run the production build.
7. Fix all errors introduced by this implementation.
8. Review the complete flow at desktop and mobile sizes.
9. Confirm the app works without an API key.
10. Confirm `.env.example` and the README are accurate.

Do not stop after generating files if the application does not compile.

---

# 39. README requirements

Update or create a README containing:

- Product description
- Main demo flow
- Technology used
- Local setup
- Environment variables
- How mock mode works
- How to run development
- How to run checks
- Current limitations
- Future opportunities

Include setup commands using the repository’s package manager.

---

# 40. Current limitations to document

Clearly state that the prototype:

- Analyses screenshots, not native Figma files
- Does not inspect hidden interaction logic
- Does not verify implementation feasibility
- Does not guarantee accessibility compliance
- Does not verify marketing claims
- Does not persist projects to a remote database
- Does not include authentication
- Uses AI inference that requires human review

---

# 41. Future direction

Do not implement these unless the core prototype is complete:

- Figma plugin
- Multiple-screen journey analysis
- Design version comparison
- Notion publishing
- Linear ticket creation
- Slack summaries
- Design-system validation
- Analytics event generation
- Organisation-specific knowledge
- Collaborative editing

They may be mentioned in the README and demonstrated as future opportunities.

---

# 42. Final response after implementation

When finished, provide:

1. A concise summary of what was built
2. Important architecture decisions
3. Files or areas changed
4. Commands run and their outcomes
5. Any remaining limitations
6. Exact instructions for running the demo
7. Any environment variables still needed

Do not say the project is complete unless the build and checks succeed.

Begin by inspecting the repository, then implement the complete application.
