# AGENTS.md

Personal portfolio site built in the **Noir** design system: a black, poster-like interface with crimson bands, a cut-out portrait, and thin display capitals.

## Canonical references

Read these before writing any UI. They are the source of truth — do not restate or invent tokens here.

- `DESIGN.md` — tokens, CSS variables, component specs, motion rules, accessibility baseline, QA checklist.
- `SKILL.md` — how to apply the system, anti-patterns, QA checklist.

If code and `DESIGN.md` disagree, `DESIGN.md` wins. Fix the code, not the doc.

`files.zip` is a duplicate archive of the original Sketch `SKILL.md` and `DESIGN.md`. It is kept for history only. Never edit inside it.

## Hard rules

These are the failures that matter most. Full detail lives in the reference files.

1. One theme: black `night` page, `snow` text. There is no light mode.
2. Three reds with separate jobs. `crimson` is a fill and only ever carries `snow` text. `blood` is for display lettering of 24px and up on black. `ember` is for small red text, rules, and focus on black. Never put red text on `crimson`.
3. Crimson runs edge to edge in three places: the hero (`band`), the skills ticker, and the project tiles (both `sheet`). The footer is black under a thin red `hairline`.
4. Surfaces are flat: no shadows, no glass. Gradients are limited to the crimson utilities, the brush disc, the system design card, and photo fades.
5. Type roles are fixed per section; see the table in `DESIGN.md`. The poster lettering is `BladeText` (vector shapes, A to Z), always with real text for screen readers. Body is Poppins.
6. Projects display as tall rounded black tiles with artwork from `public/art` on the crimson sheet. Numbers only where a real sequence exists.
7. Every interactive element has `hover`, `focus-visible`, `active`, and `disabled` states, plus `loading` and `error` where relevant.
8. Color is never the only state indicator — pair it with text, an icon, a check mark, an underline, or an outline change.
9. Labels are always visible. Placeholders never replace labels. Errors link to fields via `aria-invalid` and `aria-describedby`.
10. Focus is a 3px `ember` outline with offset (`snow` on crimson surfaces), never removed, never a faint glow.
11. Motion: one boot intro on every full page load (about 3.8s; visible Skip + Escape, scroll lock, focus to main on exit; short static take under reduced motion; SSR poster, hidden without JS), hero released as it opens, then once-only reveals and a few loops. Everything that loops must stop with `MotionToggle` and reduced motion: check `motionOff()` first. `useGSAP` with scope, SSR-safe, reverted on cleanup, no production markers. Pass elements (never bare selector strings) to GSAP calls made in async/event callbacks. Content reads without JS.
12. Decorative marks get `aria-hidden="true"`, never intercept pointer events, and never cover text, controls, or focus outlines.
13. Respect `prefers-reduced-motion` in CSS and GSAP.
14. Copy is plain, specific, confident. No invented facts, metrics, or publications.

## Workflow

1. Define the CSS variables from `DESIGN.md` once at `:root` and in the Tailwind `@theme`. Reference tokens in components — no scattered raw hex values.
2. Set `body` to `--night` background, `--snow` text, Poppins at 16px / 1.7. Pages own their gutter with the `wrap` utility so bands can run edge to edge.
3. Build layout on whitespace rhythm, then components from the variants in `DESIGN.md`.
4. Verify contrast for every foreground/background pair you introduce (`npm run contrast`), especially snow on crimson and ember on black. The script holds its own copy of the tokens; update both together.
5. Run the QA checklists at the end of `DESIGN.md` and `SKILL.md` before delivering.

## Copy

Clear, friendly, specific. Errors say what happened and how to recover; destructive actions state their consequences; empty states say what is missing and offer one clear next step.

## Commands

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + GSAP (+ @gsap/react), statically
exported (`output: "export"`, images unoptimized) into `out/`.

- Install: `npm install`
- Dev server: `npm run dev` (http://localhost:3000)
- Production build + type-check + static export: `npm run build`
- Serve the build locally: `npm run start`
- Contrast check (measured ratios, fails on violation): `npm run contrast`
- Deploy to production: `vercel --prod --yes` (project `reeha1/portfolio`)

Environment notes: Node lives at `C:\Program Files\nodejs` and is not on
`PATH`; the `npm.ps1`/`npx.ps1` shims are blocked by the execution policy,
so invoke `node`, `npm.cmd`, and `npx.cmd` with the directory on `PATH`
(Vercel CLI via `%APPDATA%\npm\vercel.cmd`). `next dev` auto-appends a
managed `nextjs-agent-rules` block to this file; keep that block untouched
and put project rules outside its markers. Dynamic route slugs must be
URL-safe (lowercase, numbers, hyphens) — brackets and special characters
make static export emit 404 pages. `vercel.json` pins the Vercel build
(`npm run build` → `out/`) with `cleanUrls` for the static routes.

## Scope

This is a personal portfolio. Content changes are expected and welcome; the visual system is not. History: the site launched in the Sketch system; the owner explicitly requested a full redesign, and Folio replaced it; the owner then requested a second redesign, and Noir replaced Folio (DESIGN.md, SKILL.md, and these rules rewritten each time; `files.zip` preserves the Sketch originals). Treat any further change to `DESIGN.md` or `SKILL.md` as a deliberate decision and call it out explicitly rather than making it quietly.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
