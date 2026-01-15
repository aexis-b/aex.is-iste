# FORM-INTEGRATION.md

## Goal
Add a minimal form + project attachment flow that sends an email notification via Resend when submitted. The email goes to `x@aex.is` and includes:
- Sender email
- Message/idea
- Selected project line items (from Attach buttons)

The UI and layout should match `design-reference/site.png` and reuse existing design tokens and layout patterns.

## Constraints (non-negotiables)
- Use existing stack only: Next.js 16 (App Router), React 19, Tailwind v4.
- No new fonts, font sizes, or custom colors. Use existing utilities from `app/globals.css`.
- No extra UI libraries. Use local components/utilities.

## Proposed UX (minimal, matches design)
- **Form card**: top-right sticky card like the design reference. Fields:
  - "From" (email)
  - "Idea" (text)
  - Submit button ("Let’s discuss")
- **Project list**: each line item has an "Attach" button (right side). Clicking toggles selection.
- **Selection visibility** (pick one, both supported by same state):
  - Option A (recommended): show selected project names as pill badges near the send button.
  - Option B: a star icon counter that increments/decrements based on selected count.
- **No direct form fields** for selected projects; only in client state and sent in the request payload.

## Data model (client)
```ts
// client state shape
selectedProjects: string[] // project title keys
```

## Data flow
1. User clicks "Attach" on a project line item.
2. Client toggles that project title in `selectedProjects`.
3. Form submit sends JSON payload to `/api/contact` (new route handler).
4. Route handler uses `RESEND_API_KEY` and sends a Resend email to `x@aex.is`.
5. UI confirms success or shows minimal error.

## API route (minimal)
**File**: `app/api/contact/route.ts`

**Request body**:
```json
{
  "from": "user@email.com",
  "idea": "Message text...",
  "selectedProjects": ["ZERO", "Pendulum"]
}
```

**Route handler outline** (use built-in `fetch`, no new deps):
- Validate `from` and `idea` are non-empty; `selectedProjects` optional.
- Call Resend REST API:
  - `POST https://api.resend.com/emails`
  - `Authorization: Bearer ${process.env.RESEND_API_KEY}`
  - JSON body:
    - `to: ["x@aex.is"]`
    - `from: "Aexis <no-reply@aex.is>"` (must be a verified sender in Resend)
    - `subject: "New AEXIS inquiry"`
    - `text` or `html` built from form fields + selected projects
- Return `{ ok: true }` or `{ ok: false, error }`.

## Email content (minimal text format)
```
From: {{from}}
Idea: {{idea}}
Projects: {{project list or "None"}}
```

## Environment setup
- Ensure `RESEND_API_KEY` exists in `.env.local` and in production environment variables.
- Verify the sender domain in Resend and choose a valid `from` address.

## UI details (match design)
- Reuse existing grid/padding classes from `app/page.tsx`:
  - `grid-cols-4 md:grid-cols-8 lg:grid-cols-10`
  - `gap-x-4/6/8`, `gap-y-24/28/32`, `px-4/6/8`, `py-6/8`
- Use existing tokens only: `bg-background`, `text-foreground`, `border`, `bg-invert`, `text-invert`, etc.
- Attach buttons align right per line item, likely with a small icon + label.
- Badges near send button use existing border + background tokens (pill with `rounded-full` or `rounded-xl` if already used).

## Minimal implementation steps (handoff-ready)
1. **Add API route** `app/api/contact/route.ts` with Resend fetch call.
2. **Add client state** for `selectedProjects` in the main page component.
3. **Wire Attach buttons** to toggle project titles in state.
4. **Render selection UI** near send button (badges or counter).
5. **Wire submit** to POST to `/api/contact` with `from`, `idea`, `selectedProjects`.
6. **Add success/error UI** (lightweight text, no new styles).

## Edge cases
- Missing `RESEND_API_KEY` → return 500 with clear message.
- Invalid email in `from` → block submit or return 400.
- No selected projects → send "Projects: None".

## Acceptance checklist
- [ ] Clicking Attach toggles selection state.
- [ ] Selected projects appear near submit button (badge or count).
- [ ] Submit sends email to `x@aex.is` with selected projects listed.
- [ ] Works in both light/dark themes and matches `design-reference/site.png`.
