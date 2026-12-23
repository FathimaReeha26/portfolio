# Changes

Changelog for the portfolio site. Newest first. `Unreleased` tracks work
that is in the working tree but not committed yet.

## Unreleased

- Redesign: Noir replaces Folio. Black canvas, crimson bands, poster hero with a cut-out portrait, hand-drawn blade lettering, new type (Italiana, Cinzel, Kaushan Script, Permanent Marker, Poppins).
- Added portraits in `public/photos/`, plus Skills, Education, Recent project, and Toolkit sections on the home page. Certifications section ready in `content/certificates.ts`, hidden while empty.
- Retouched all portraits (clean edges, neutral skin tone, matched light), drew artwork for projects and experience, and aligned every section to one grid.
- The hero and pictures now fit the height of a 1080p laptop screen, and artwork that fails to load is tried again.
- New boot intro: the name is cut in two and the screen splits open. Motion added to every section, the artwork, and the header, with a site-wide pause switch.
- System design is now a numbered wire of steps with icons, and Tools and skills is three cards with an icon for each skill.
- Drawn avatars replace the photos in About, Education, and Contact.
- Fixed the home page staying blank on phones: the intro rendered different markup from the static HTML.
- Removed the light theme and its toggle (`components/ThemeToggle.tsx`, `lib/theme.tsx`).
- `DESIGN.md`, `SKILL.md`, and the `AGENTS.md` rules rewritten to match.

- Added GSAP animation dependencies (`gsap`, `@gsap/react`).
- Added intro screen: `components/IntroScreen.tsx` with `lib/introBus.ts` event bus.
- Reworked control components (`Button`, `Card`, `Chip`, `Input`, `Spinner`, `Textarea`) and trimmed `app/globals.css`.
- Updated `app/layout.tsx` and `public/favicon.svg`.

## 2026-10-06

- Enable clean URLs for static export routes (`66780b3`).
- Untrack agent-tooling files (`.agents`, `skills-lock.json`) (`83f37e3`).
- Polish pass: fewer doodles, no section dividers, un-carded skills (`46023ae`).
- Personalize portfolio from owner resume; hide empty sections (`df43aaf`).
- Fix Vercel deploy: explicit build command and output directory (`c12f67d`).

## 2026-10-01

- Docs: mark Vercel as the hosting target (`4b57ef6`).

## 2026-09-30

- Build Sketch-style CS portfolio: Next.js static export with placeholder content (`01cee27`).
