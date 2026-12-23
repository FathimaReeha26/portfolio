---
name: noir-design
description: Use this skill for UI in this portfolio's Noir style — black canvas, crimson studio-light bands, a cut-out portrait over a widely spaced title, thin display capitals, and single brush-script accents in red. Read DESIGN.md in this folder for the full token and component specification.
---

# Noir Design Skill

Noir makes a personal site feel like a poster: high contrast, one color, and a real person in front. **Read `DESIGN.md` first** for tokens and component specs; this file covers how to apply them.

## The look in six rules

1. **Black page, white text.** One theme only.
2. **Each red has a job.** `crimson` fills, `blood` letters large, `ember` writes small. No red on `crimson`.
3. **Bands are events.** Crimson runs edge to edge behind the hero, the skills ticker, and the project tiles, nowhere else.
4. **One red moment per heading.** An accent word or a script word, not both.
5. **Photos melt into the page.** Real photos only in the hero and the Skills disc, no frames. Drawn avatars everywhere else.
6. **Flat everywhere else.** Thin borders, small radii, no shadows or glass.

## Workflow

1. Use tokens from `app/globals.css`; no raw hex in components.
2. Wrap content in `wrap`; leave bands unwrapped and wrap their contents.
3. Use the heading styles at the top of `app/page.tsx` for home sections, `SectionHeading` elsewhere, and `Reveal` for scroll reveals.
4. Keep copy in `content/`; never invent facts to fill a layout.
5. Run `npm run contrast` and `npm run build`, then the checklist at the end of `DESIGN.md`.

## Anti-patterns

- Folio and Sketch remnants: cream paper, amber, pine, teal, handwriting body text
- Red body copy, red on red, or a third band
- Script or marker type for more than a couple of words
- Glow, glass, soft shadows, scroll-jacking, parallax
