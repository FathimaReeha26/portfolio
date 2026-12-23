# Noir Design System

A black, poster-like portfolio: crimson studio light, a cut-out portrait standing in front of a widely spaced title, tall thin capitals, and one brush-script word at a time. Token and component reference; see `SKILL.md` for how to apply it.

## 1. Color

| Token | Value | Purpose |
| --- | --- | --- |
| `night` | `#000000` | Page canvas, project boxes |
| `snow` | `#F7F3F2` | All text, on black and on crimson |
| `crimson` | `#A50F05` | Fill: buttons, centre of the hero band. Carries `snow` text only |
| `blood` | `#CC190B` | Display lettering on black, 24px and up only (3:1) |
| `crimson-deep` | `#7A0A04` | Button hover, band falloff |
| `ember` | `#FF3B2F` | Small red text, links, rules, marks, and focus on black |
| `ember-soft` | `rgba(255, 59, 47, 0.18)` | Hover wash on text buttons |
| `panel` | `#140C0C` | Quiet tinted panels |
| `line` | `rgba(247, 243, 242, 0.18)` | Borders and dividers |
| `success` / `danger` | `#86C989` / `#FF9A92` | Real states only, always with an icon or label |

- One theme. There is no light mode.
- The reds are not interchangeable: `crimson` fills, `blood` is for large lettering, `ember` is for small text. None of them goes on `crimson`.
- Tokens live in the `@theme` block of `app/globals.css`. `scripts/check-contrast.mjs` keeps its own copy; change both together.

## 2. Typography

| Role | Font | Usage |
| --- | --- | --- |
| Title | `BladeText` | Hero title and role, intro name. Vector letters drawn for this site, A to Z only, always paired with real text for screen readers |
| Display | Italiana | About, Skills, Education headings (uppercase), item titles, skill group names, menu |
| Caps | Cinzel | Hero intro text, project headings and tiles |
| Block | Arial | Work experience heading |
| Marker | Permanent Marker | "About" over Education, "Project work" |
| Script | Kaushan Script | "personal" over Skills, always `blood` |
| Body/UI | Poppins | Everything else; tabular numerals for facts |

- Scale: `12 / 14 / 16 / 20 / 26 / 36 / 48 / 64px`; hero and section titles are fluid with `clamp()`.
- Italiana is thin: do not use it below 20px.
- Each heading gets at most one red moment, either an accent word or a script word.
- Body measure stays under 70ch.

## 3. Layout

- `wrap` sets the page gutter and 76rem maximum. Pages and sections apply it themselves so bands can run edge to edge.
- `poster` defines `--u`, the unit every hero measure is built from, so the poster keeps its proportions at any width.
- Pictures beside text use `fit-screen` with `--ratio`, and `--u` also depends on height, so nothing important is cut off on a short laptop. Check 1536x730 and 1280x585, the usable sizes of a 1080p laptop at 125% and 150% scaling.
- `band` is the hero's crimson falloff; `sheet` is the diagonal crimson behind the project tiles, the skills ticker, and the Technical Skills card; `hairline` is the thin red divider.
- `photo-fade` dissolves the foot of a photo into the page.
- Radii: 4px chips, 6px controls, 10px boxes, 28px project tiles and cards. No shadows, no glass.

## 4. Components

- **Header:** name left, email right, one menu button at every width.
- **Hero:** spaced red title, crimson band, cut-out portrait whose head breaks into the title, then the role in white and a small-caps intro. The lettering is `aria-hidden`; the `h1` holds her name and role.
- **BrushPortrait:** cut-out inside `public/art/brush-disc.svg`. Used in Skills and Contact.
- **Experience:** two stepped artwork panels, one per entry, traced by a thin white line.
- **Artwork:** `public/art`, drawn by `scripts/make-art.mjs`. Snow line work and `ember` accents over a crimson glow. Decorative, so `alt=""`. Every project needs an `art` file. No invented screenshots or numbers.
- **Columns:** every two-column section uses equal halves with a 4rem gap, so all sections share one left edge and one centre line. The header uses the same `wrap` gutter.
- **Recent project:** first entry in `content/projects.ts`, text left, `FlowCard` on the right: one numbered row per step (icon, name, one plain line) on a single crimson wire, with a signal running down it.
- **Toolkit:** one card per skill group (crimson, black, white), each skill an icon from `ToolIcon` with its name below or beside it.
- **Certifications:** hidden until `content/certificates.ts` has entries.
- **Section heading** (CV page): `title` plus optional `accent` or `script`, left or centred.
- **Button:** primary is crimson fill with snow text; secondary is bordered; tertiary is an ember-underlined text button; destructive is danger fill with black text. 48px minimum, with hover, active, disabled, and loading states.
- **Project tiles:** tall rounded black tiles on the crimson sheet, artwork above the text, with a "View project" link beneath that stretches over the tile.
- **Timeline:** single line, ember nodes, tabular dates.
- **Chips:** small bordered labels; selected is a snow fill plus a check mark.
- **Forms:** visible labels, ember focus border, errors linked with `aria-invalid` and `aria-describedby`.
- **Modal, alerts, tables:** flat and bordered; meaning never by color alone.

## 5. Photos

Only two real photos are used: `reeha-hero` (hero) and `reeha-skills` (red disc), both transparent cut-outs with one skin tone, measured from a daylight photo of the owner (midtone about 212, 161, 140). Every other portrait is a drawn avatar from `scripts/make-art.mjs`: `avatar-about`, `avatar-education`, `avatar-contact`. Do not add more retouched photos. Paths and sizes live in `site.photos`. Crop above the event badge.

## 6. Motion

Motion is generous, but every piece plays once or can be paused.

1. **Boot intro** on every full page load, about 3.8 seconds: code streams past, the name slams together from two cut halves, one slash splits the screen open. Skippable by button, click, or Escape; a short static take under reduced motion; hidden without JS.
2. **Hero**, released as the intro opens: the band wipes out from the middle, she rises from it, the lettering drops in letter by letter. Sparks drift behind her, and the layers separate slightly with the scroll and the mouse.
3. **Scroll reveals** (`Reveal`), once each. Headings tumble in by letter (`data-chars`), paragraphs rise by line (`data-lines`), lists arrive in turn (`data-item`). Kinds: `up`, `left`, `right`, `wipe`, `draw`, `disc`.
4. **Scroll-linked** (`ScrollFx`): reading line under the header, `data-float`, `data-turn`.
5. **Loops:** the skills ticker, the system design signal, the sparks, and the CSS motion inside `public/art`.
6. **Pointer:** project tiles lean toward the mouse, tool icons tip, contact icons tip.

Rules: `MotionToggle` in the menu and footer pauses everything that loops, and the choice is remembered. Ask `motionOff()` before animating; it covers the switch and reduced motion. Artwork has a `-still` twin for both cases. Always animate *from* the final state so content reads without JS. One transform per wrapper.

## 7. Accessibility (WCAG 2.2 AA)

- Verify pairs with `npm run contrast`.
- 3px focus ring with offset: `ember` on black, `snow` on crimson.
- 44px targets, semantic HTML, decorative marks `aria-hidden`, reduced motion honored.

## 8. Content

Plain, specific, confident. No invented facts, metrics, or certificates. Empty sections stay hidden.

## 9. QA checklist

- Black canvas, snow text, no red text on crimson
- One red moment per heading; no Italiana below 20px
- Hero portrait overlaps the title without covering her face or any text a reader needs
- No horizontal scroll at 375, 768, and 1440px
- Contrast script and build pass; focus visible everywhere; reduced motion static
