# AGENTS

Purpose: keep the AEXIS design system consistent as agents work.

## Non-negotiables
- Use the local font set in `app/layout.tsx` via `font-sans` / `--font-site`. No new font families.
- Font sizes only: 24px, 12px, 8px. Use `text-md` (24), `text-base` (12), `text-sm` (8). Do not add other `text-*` sizes.
- Reuse existing utilities from `app/globals.css` and current components. No new color values.
- Reference `design-reference/site.png` regularly to keep layout, spacing, and proportions aligned with the design.
- The app is a static Next.js site; do not introduce databases, background jobs, or external services beyond Resend.
- Spacing must be constrained to a small set (e.g., 16px, 32px, 64px) and scale down consistently on mobile breakpoints (use simple ratios like 1/2 or 2/3 of the base spacing).

## Color + theme (auto swap)
- Default theme is `theme-aexis` on `<html>`. It defines `--background`, `--foreground`, `--border`.
- Dark mode swaps automatically via `prefers-color-scheme: dark`. Do not add manual toggles or custom media queries.
- For inverted sections, apply `theme-invert` to a container OR use `bg-invert` + `text-invert` (and `*-muted` variants). These auto swap in dark mode.
- Use tokenized classes only: `bg-background`, `text-foreground`, `border`, `bg-paper`, `bg-ink`, `bg-invert`, `text-invert`, and their `*-muted` variants. Do not hardcode HSL/HEX/RGB.

## Typography
- Default text uses `font-sans` and inherits from `html, body`.
- Use `text-md` for display/hero text, `text-base` for body/labels, `text-sm` for meta/captions.
- Keep the global line-height; do not override unless required for layout.
- Use only the local fonts in `app/fonts`. Do not introduce any other font families or sources.

## Layout and responsiveness
- Mobile first. Layouts must work from small screens through large desktop.
- Reuse existing grid and spacing patterns (see `app/page.tsx`): `grid-cols-4 md:grid-cols-8 lg:grid-cols-10`, `gap-x-4/6/8`, `gap-y-24/28/32`, `px-4/6/8`, `py-6/8`.
- Keep consistent radii (`rounded-xl`, `rounded-4xl`) and borders that rely on `--color-border`.

## Reuse and repetition
- When adding a new section or component, copy an existing class string and adjust minimally.
- Prefer shared patterns and repeated class sets over one-off styling.
- If a new style feels necessary, update `app/globals.css` first and document it here.

## Form + Resend integration constraints
- Use Resend only for notifications. The form submission must email `x@aex.is`.
- Read `RESEND_API_KEY` from `.env.local` and environment variables in production.
- Follow the plan in `FORM-INTEGRATION.md` for UX, payload shape, and API route outline.
