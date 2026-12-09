# PeoCap Website — Design System & Content Audit

Source of truth: https://afriwayholdings.wixsite.com/peocap (Wix site, 5 pages, fetched 2026-12-09).
This document records what was found before any recreation work began, per the project brief.

## 1. Site map (as found)

| Page | Original URL | Local file |
|---|---|---|
| Home | `/` | `index.html` |
| Who We Are | `/who-we-are` | `who-we-are.html` |
| Apply Today | `/about-4` | `apply-today.html` |
| Our Team | `/our-team` | `our-team.html` |
| Contact | `/contact` | `contact.html` |

Nav also showed a **"More"** item with no reachable sub-links in the rendered markup (static fetch could not expose a hidden dropdown, if any). **Omitted** from the rebuild rather than invented — documented here per the "don't invent, document instead" rule.

## 2. Colour palette (extracted from the site's own CSS custom properties)

Primary brand colour, confirmed by repeated use across buttons/accents in the live CSS:

- `--color-primary: #7CC047` (rgb(124,192,71)) — green, "growth"
- Neutrals used site-wide: `#000000`, `#FFFFFF`, `#191919` (heading-adjacent dark), `#616161` (body gray), `#E8E8E8` (hairline/bg gray)
- A dark navy cluster appears in one accent group: `#151938` / `#2A1C52` / `#5439A4` — used here as a secondary "ink" / dark-section colour, since the live site used it for at least one contrasting block.

These became the token values in `css/tokens.css`.

## 3. Typography (extracted from the site's embedded `@font-face` / custom properties)

- Headings: **Questrial** (confirmed Google Font, used at 80/70/56/34/25/22/18px in the source) → kept exactly, loaded from Google Fonts.
- Body copy: site used licensed fonts (Avenir, Din Next) not legally redistributable here → substituted **Mulish** (Google Fonts), a comparable clean humanist sans, as the closest open-license pairing to Questrial.

## 4. Assets retrieved (saved under `assets/images/`)

All originals pulled directly from `static.wixstatic.com`, resized/compressed for web (originals were 2–5MB each; see "performance" notes below).

- `logo-mark-circle.png` — the leaf/circle mark used in the live nav (no wordmark text in the graphic itself)
- `logo-peocap-full.jpg` — compact logo combining the growth-bar icon + leaves (used for favicon / schema)
- `hero-banner-growth-coins.jpg` — hero stock photo (coins + seedlings)
- `leaf-illustration-1.png`, `leaf-illustration-2.png` — the two decorative leaf line-art graphics from "About PeoCap"
- `boardroom-office-stock.jpg` — "Why Choose PeoCap" section photo
- `who-we-are-banner.jpg` — "Who We Are" header banner photo
- `mpho-tsheole-headshot.png`, `lindani-sigxashe-headshot.png` — real team headshots
- `apply-today-team-photo.webp` — real photo of the team outside the OBPI building (Apply Today banner)
- `mining-construction-site.jpg` — Contact page support-section photo
- `coal-mining-aerial.jpg` — "Our Partners" decorative photo
- `partner-logo-obpi-incubator.png`, `partner-logo-lekoa-technologies.png`, `partner-logo-m2c-consulting.png`, `partner-logo-live-well-group.png`, `partner-logo-obp-investments.png` — the five real partner/client logos from the "Our Partners" strip
- `contact-method-icons.png` — original stacked phone/WhatsApp/email icon graphic (kept for reference; rebuilt as inline SVG in the live markup for crisper, theme-coloured icons)

**Not carried over / flagged:**
- `our-approach-graphic.png` — the original "Our Approach" section was a static infographic *image* containing real text (Screening Requirements / Application Completion / Get Funded). That text has been extracted and rebuilt as real, accessible HTML (see Who We Are page) instead of an image, for accessibility and responsiveness. Original image kept in `assets/images/` for reference, unused in markup.
- Footer social icons (Facebook/LinkedIn) on the live site link to **Wix's own generic company pages**, not a real PeoCap profile — almost certainly an unfinished template default. Carrying them over would be a broken/misleading link ("button that looks functional but does nothing" / points to the wrong company), so they were **omitted** from the footer. The two real, working social links that do exist — the individual LinkedIn profiles of Mpho Tsheole and Lindani Sigxashe — are preserved on the Our Team page.
- No dedicated favicon existed (site served Wix's own default favicon) — a favicon derived from the real PeoCap logo mark is used instead.

## 5. Content inventory

All headline/body copy, the testimonials, the funding terms (10k–250k, 65/35 split, 20–40% equity, 12-month timeline), the leadership message from Mpho Tsheole, team bios, phone numbers, email, and the three branch addresses were extracted verbatim from the live site and carried into the rebuild unchanged. Branch/label pairing (Main Office / Mogwase Branch / Pretoria Branch vs. the three street addresses) was not explicit in the source markup; paired here using the addresses' own geography (Bodirelo Industrial Park is in Mogwase; Lynnwood is a Pretoria suburb; Rustenburg address treated as the Main Office) rather than guesswork.

The real, working external application link (Google Form) and real individual team LinkedIn profiles were preserved as-is.

## 6. Tokens (implemented in `css/tokens.css`)

Colour, typography scale (`clamp()`-based, derived from the 80/70/56/34/25/22/18px source scale), spacing scale, radii, shadows and breakpoints — see that file for exact values.
