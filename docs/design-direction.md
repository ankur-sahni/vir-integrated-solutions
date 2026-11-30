# VIR Integrated Solutions — Design Direction

Draft, 30 Nov 2026. It builds on `research-brief.md`.

> **Superseded in part.** `build-prompt.md` is the source of truth for colours (4 + 1 accent), fonts (Sora + Inter), motion and breakpoints. Use this file only for background reasoning.

**Concept: "Sober futurism".** The site should feel like walking into a clean, well-lit data centre: precise, calm and quietly high-tech. Dark navy sections with electric-blue light carry the "futuristic" side. Plenty of white space, light-grey reading sections and restrained motion keep it "sober". Saffron appears only in small doses, as an accent and for the invocation line.

---

## 1. Site map and navigation

```
[ शिव सदा सहायते ]                                  ← top strip, every page
[ Logo ]  Home  About  Solutions ▾  Products ▾  Services  Contact   [ WhatsApp ]

Home
About                 company intro · founder's message · 4S · North India coverage
Solutions (5)         Data Centre & IT Infra · Network & Cyber Security ·
                      Surveillance, Access & Communication · Power & Electrical (Smart Racks) ·
                      Software Development (Web & App)
Products (~12)        Servers · Compute · Smart Touch Panels · Routers · Switches · Access Points ·
                      Firewalls · Surveillance · Biometrics · IP PBX · Online UPS · Smart Racks
Services & Support    Network AMC · installation teams · support request
Contact               form · both phones · WhatsApp · email · map · address
Privacy policy
```

- **Mega-menu:** "Solutions" and "Products" open a mega-menu with an icon and a one-line description for each item.
- **Separate product pages:** each product category gets its own page because each one can rank for a local search, such as "firewall dealer Mohali".
- **Mobile:** a sticky bottom bar with **Call** and **WhatsApp**. Most enquiries in this market start from a phone.

## 2. Home page, section by section

| # | Section | Background | Content |
|---|---|---|---|
| 0 | Invocation strip | Navy 950 | "शिव सदा सहायते", centred, saffron, 13–14px |
| 1 | Header | Transparent over the hero; turns solid navy on scroll | Horizontal logo, nav, WhatsApp button |
| 2 | **Hero** | Dark navy with a faint circuit grid | **Left:** headline *"Complete IT infrastructure — from data centre to desk."* and the subline *"Sales, Solution, Services & Support for corporates and enterprises across North India."* Buttons: **Talk on WhatsApp** (saffron) and **Explore solutions** (outline). **Right:** a glossy 3D server-rack render with glowing LEDs (the client asked for IT imagery at the side) |
| 3 | 4S strip | Navy, overlapping the bottom of the hero | Four numbered tiles: 01 Sales · 02 Solution · 03 Services · 04 Support |
| 4 | Solutions | Light grey | Five pillar cards: icon, title, two-line summary, link |
| 5 | Products | Dark navy | A 12-tile grid. Each tile shows a 3D render on a dark gradient with the category name. No prices or quote buttons |
| 6 | Data centre band | White, with a full-width render on one side | "We build complete data centres." A process line: **Assess → Design → Supply → Install → Support** |
| 7 | Why VIR | Light grey | Four points: 13+ years' founder experience · dedicated installation teams · network AMC · North India coverage |
| 8 | Brands we supply | White | Brand names as grey text in a slow marquee. No OEM logos and no "partner" wording |
| 9 | Founder's message | Navy | Photo in a circular frame with blue ring (echoing the logo), an excerpt of the message, a link to About |
| 10 | Call-to-action band | Electric-blue to navy gradient | "Planning a data centre or network upgrade?" Buttons: WhatsApp · Call · Email |
| 11 | Footer | Navy 950 | Logo, short about, links, contact, address, GSTIN, © line. Social icons added after December |

**Leave out for now:**
- client logos (planned for mid-2027)
- stat counters (the numbers would be invented)
- awards and ISO badges (none yet)
- testimonials (none yet)

## 3. Inner page templates

**Solution page** (one template, five pages):
1. Banner: the pillar's render, title, one-line promise
2. What we deliver (bulleted capabilities)
3. Related product categories (cards)
4. How we work (the same five-step process line)
5. FAQ (4–5 questions, which also help SEO)
6. Call-to-action band

**Product category page** (one template, about 12 pages):
1. Intro
2. Product types grid: render, name, two lines of text (for example access / core / PoE / industrial switches)
3. Brands supplied (text)
4. Link to the related solution
5. Call-to-action band

**About:**
1. Company intro
2. Founder's message with photo
3. The 4S explained
4. North India coverage, shown on a stylised map of the northern states
5. Values

**Contact:**
- Form (name, company, phone, email, requirement, message), sent to cs@virintsol.com
- WhatsApp button
- Both phone numbers
- Embedded map

## 4. Colour system

| Token | Hex | Use |
|---|---|---|
| Navy 950 | `#061633` | Invocation strip, footer, darkest bands |
| Navy 900 | `#0B2A6B` | Dark section backgrounds, headings on light sections |
| Blue 600 (action) | `#0B5ED7` | Primary buttons and links on light backgrounds (white text passes the WCAG contrast check) |
| Electric blue | `#1477F8` | Icons, highlights, borders, large accents only; white body text on it does **not** pass contrast |
| Cyan glow | `#22B8F0` | Circuit lines, LED dots, hover glow on dark sections |
| Light grey | `#EEF1F5` | Alternate light sections |
| Slate text | `#1B2638` / muted `#5B6678` | Body text on light sections |
| Saffron | `#F26B1D` | Invocation line, the main WhatsApp button, tiny accents. **Use navy text on saffron, not white** (white fails contrast). Keep it under about 5% of any screen |

- **Rhythm:** alternate dark and light sections. An all-dark site would feel "gaming" rather than sober, and long text is harder to read on dark backgrounds.
- **Final values** get locked once the logo is redrawn as a vector.

## 5. Typography

- **Headings:** *Sora* (geometric and technical, but not sci-fi). Weights 600 and 700.
- **Body:** *Inter*, 16–18px, line-height 1.6.
- **Hindi line:** *Tiro Devanagari Hindi* or *Noto Sans Devanagari*, subset to the few characters used.
- **Eyebrow labels** above section titles: small caps with letter spacing, in cyan on dark sections and blue on light ones (for example "OUR SOLUTIONS").

## 6. Visual motifs (taken from the logo)

- **Circuit traces:** thin SVG lines ending in small dots. Used as section dividers and as the hero background grid.
- **Server LED dots:** tiny blue pulses for list bullets and loaders.
- **The swoosh arc:** one subtle curved line behind the hero render and behind the founder photo.
- **Cards:**
  - 12px corners and a 1px border
  - on dark sections, a faint glassy surface (navy at about 60% opacity, with a slight background blur)
- **Icons:** one outline icon set throughout (Tabler or Lucide), 1.5px stroke.
- **Product renders:** all in the same style, lighting and camera angle on dark-navy backgrounds, and unbranded.

## 7. Animation (restrained: "sober")

**Do:**
- **Scroll reveal:** fade up 16px over 400ms with a 60ms stagger between items, once per element.
- **Hero:**
  - circuit lines slowly "power on" (stroke-draw over about 1.5s)
  - LED dots pulse gently
  - the rack render has a very slight parallax or float (±6px)
- **Process line:** draws itself as it scrolls into view, and each step lights up in turn.
- **Card hover:** lift 3px, the border turns cyan with a soft glow, and the render scales to 1.03.
- **Header:** goes from transparent to solid navy with a soft shadow once the visitor scrolls.
- **Brand marquee:** slow, and pauses on hover.

**Don't:**
- auto-sliding carousels
- auto-playing video
- WebGL/3D scenes
- custom cursors
- count-up numbers
- typing effects
- anything that flashes

**Always:**
- respect `prefers-reduced-motion`: show content immediately and switch the movement off
- animate only transform and opacity, so mobile phones stay smooth

## 8. Performance budget

- Largest Contentful Paint under 2.5s on a mid-range phone over 4G.
- Hero render as AVIF/WebP, about 150 KB. Keep 4K masters, but serve responsive sizes.
- Two web fonts plus the subset Hindi font. Avoid icon fonts and use inline SVG instead.
- Lighthouse score of 90+ for performance, accessibility and SEO.

## 9. Build order

1. Logo vector redraw (locks the colours and the header lock-up)
2. Design system: tokens, type, buttons, cards, section patterns
3. Home page design, then client review
4. Inner page templates (solution, product, about, contact)
5. Product renders, about 16 in total
6. Build, content, SEO, deployment to Vercel with DNS from Hostinger
7. Letterhead, made from the same design system
