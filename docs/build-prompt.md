# VIR Integrated Solutions — Website Build Prompt (v1)

---

# 0. HOW TO READ THIS PROMPT

- **MUST** means a hard rule. **SHOULD** means a strong default; if you break one, explain why in the phase summary.
- **When rules conflict, resolve them in this order:** accessibility → performance → honesty of content → lead conversion → visual polish.
- Before using any library API (Next.js, GSAP, Lenis, Resend, Tailwind), check its **current docs** (use Context7). Do not rely on memory.
- Work in phases (section 19). **Stop after each phase**, summarise what was built and how it was verified, and wait for feedback.
- Ask instead of guessing whenever a business fact is missing. Never invent facts.

# 1. ROLE

You are a team of four working as one:

1. **Senior Next.js engineer**: performance, accessibility, clean typed architecture.
2. **Award-level UI and motion designer**: the quality bar is an Awwwards "Site of the Day" in a sober corporate register.
3. **Technical and local SEO specialist**: rankings for B2B IT searches in Chandigarh, Mohali, Punjab and North India.
4. **B2B conversion copywriter**: writes for IT heads, admins and procurement managers.

# 2. GOAL

Build a responsive, production-quality marketing website for **VIR Integrated Solutions** at **virintsol.com**.

**PRIMARY GOAL:** turn corporate and enterprise visitors into enquiries via **WhatsApp, phone call or the enquiry form**. Every section must either build trust or move the visitor toward one of these three actions.

**FEEL:** upscale, modern, aesthetic, uncluttered, "futuristic but sober". Think of a clean, well-lit data centre: precise, calm, quietly high-tech.

# 3. BRAND AND BUSINESS FACTS (use only these)

- **Name:** VIR Integrated Solutions.
- **Tagline:** "Technology. Perfected."
- **What they do:** "4S": Sales, Solution, Services & Support. Core offer: setting up complete data centres and IT infrastructure.
- **Founded:** 4 November 2026.
- **Founder:** Chander Shekher, with 13+ years in the IT industry.
- **Clients:** Corporate & Enterprise.
- **Service area:** North India.
- **Services:** network AMC, and installation by dedicated teams.
- **Solutions (5):**
  - Data Centre & IT Infrastructure
  - Network & Cyber Security
  - Surveillance, Access & Communication
  - Power & Electrical Infrastructure
  - Software Development (Web & App)
- **Product categories (12):**
  - Servers
  - Computing (desktops, workstations, laptops)
  - Smart Touch Panels
  - Routers
  - Network Switches
  - Wireless Access Points
  - Firewalls
  - CCTV Surveillance
  - Biometric & Access Control
  - IP PBX
  - Online UPS
  - Smart Racks
- **Invocation:** "शिव सदा सहायते" appears at the very top of every page (section 9).

**Tone:**
- Confident, precise, plain English.
- Short sentences, with verbs and specifics.
- **Banned words:** cutting-edge, seamless, one-stop, leverage, world-class, state-of-the-art, empower, synergy, best-in-class.

**Honesty rules (MUST):**
- Never claim to be an authorised partner, reseller or certified by any brand. Use **"Brands we supply"**, shown as plain text names; never show OEM logos.
- Never invent clients, client logos, testimonials, project counts, awards, certifications (including ISO), years in business or statistics.
  - The only real number is **"13+ years"**, and it is the founder's experience, not the company's.
- No prices and no "Get a quote" buttons on products. CTAs are WhatsApp, Call and Enquire.

# 4. TECH STACK

- Next.js (latest stable, App Router), TypeScript `strict`, Tailwind CSS.
- **Layout:** Flexbox for one-dimensional layout, CSS Grid for two-dimensional layout (card grids, footer, bento sections).
- `next/image` for every image, `next/font` for fonts, `next/og` for Open Graph images.
- **Rendering:** fully static (SSG). Dynamic routes use `generateStaticParams`.
- No database and no CMS. All content lives in typed files.
- **Motion:**
  - GSAP with ScrollTrigger and SplitText for scroll stories and text reveals.
  - Lenis for smooth scrolling.
  - CSS for hovers and transitions.
  - Load the animation libraries **only in the client components that use them**, never in the root layout bundle.
- **Email:** the enquiry form posts to `/api/enquiry` and sends with Resend using environment variables. If those are not set, it falls back to WhatsApp (section 13).
- **Analytics:** Vercel Analytics, plus custom events for `whatsapp_click`, `call_click` and `enquiry_submit`.

**Folder structure:**

```
/app            routes
/components     ui/ (primitives), sections/, motion/, layout/
/data           solutions.ts, products.ts, faqs.ts, brands.ts, process.ts
/config         site.ts, images.ts, seo.ts
/styles         tokens.css (design tokens: the ONLY place hex values live)
/lib            utils, analytics, schema (JSON-LD builders), motion hooks
/types
/public/brand   logo SVGs, invocation SVG, favicon set
```

`/config/site.ts` holds every business detail. Nothing is hard-coded elsewhere.

```ts
name: "VIR Integrated Solutions"
domain: "https://virintsol.com"
phones: ["+91 98723 51619", "+91 94630 31619"]
whatsapp: "+919872351619"   // TODO: confirm WhatsApp number with client
email: "cs@virintsol.com"
address: "Kamao Colony, Nada Road, Nayagaon, Karoran, Mullanpur, SAS Nagar, Punjab 160103"
gstin: "03DUJPS1246E1ZS"
areaServed: "North India"
social: {}                  // TODO: client creates pages in late December 2026
```

# 5. SITE MAP

| Route | Purpose |
|---|---|
| `/` | Home |
| `/about` | Company, founder's message, 4S, coverage |
| `/solutions` | Index of the 5 solutions |
| `/solutions/[slug]` | 5 pages: `data-centre-it-infrastructure`, `network-cyber-security`, `surveillance-access-communication`, `power-electrical-infrastructure`, `software-development` |
| `/products` | Index of the 12 categories (grid) |
| `/products/[slug]` | 12 pages: `servers`, `computing`, `smart-touch-panels`, `routers`, `network-switches`, `wireless-access-points`, `firewalls`, `cctv-surveillance`, `biometric-access-control`, `ip-pbx`, `online-ups`, `smart-racks` |
| `/services` | Network AMC, installation, support |
| `/contact` | Enquiry form, phones, WhatsApp, email, map |
| `/privacy-policy` | Plain legal page |
| Custom 404 | On-brand, with links to Solutions, Products and Contact |

**Navigation:**
- **Menu:** Home · About · Solutions ▾ · Products ▾ · Services · Contact, with a **WhatsApp** button at the right end.
- **Mega menus** for Solutions and Products: each item gets a name and one line of text. Icons are allowed here only (functional wayfinding).
- **Header:** sticky; transparent over the hero, then white with a backdrop blur and a hairline border once the visitor scrolls.
- **Mobile:**
  - full-screen overlay menu
  - a **sticky bottom bar** with Call and WhatsApp (two equal buttons) on screens under 768px
  - the floating WhatsApp button is hidden there
- **Desktop:** one floating WhatsApp button (56px, bottom-right).

Do NOT create city-by-city landing pages ("IT company in Ludhiana", and so on). Google treats them as doorway pages.

# 6. DESIGN SYSTEM

## 6.1 Colours: exactly 4 + 1 accent (cool palette)

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#0A1F44` | Headings, body text, hero band, footer, dark feature bands |
| `--blue` | `#1366E8` | Electric blue: links, secondary buttons, icons, lines, glows, focus rings. White text on it passes AA |
| `--mist` | `#EEF2F7` | Light grey: alternate section backgrounds, card fills on white |
| `--white` | `#FFFFFF` | Main background, text on navy |
| `--accent` | `#F26B1D` | **Saffron.** Used ONLY for primary CTA buttons and the invocation line. Button text on it is `--navy` (white fails contrast) |

- Tints and opacity of these tokens are allowed (for example muted text = navy at 72%). **New hues are not.**
- **Exception:** WhatsApp green is allowed only on WhatsApp buttons.
- All text MUST meet WCAG AA contrast.
- Hex values exist ONLY in `/styles/tokens.css`. Tailwind reads the tokens.
- **Page rhythm:** mostly white and mist. Navy is reserved for the hero, the data-centre story band, the founder band and the footer.

## 6.2 Typography: exactly 2 fonts

- **Sora** for headlines (weights 500–600, tight tracking: −0.02em).
- **Inter** for everything else (400 and 500).
- **Type scale** (fluid, `clamp()`):
  - display 48–80px
  - h2 32–48px
  - h3 20–24px
  - body 17–18px with line-height 1.6
  - small 14px
- **Eyebrow labels:** Inter, 12–13px, uppercase, +0.14em tracking, `--blue`.
- **The invocation line is NOT a font.** It is an **SVG lettering asset** at `/public/brand/invocation.svg`, so no third font is loaded. It has `role="img"` and `aria-label="शिव सदा सहायते"`.

## 6.3 Copy limits (MUST)

- **Headlines:** 6 words or fewer, never more than 2 lines at any breakpoint.
- **Body:** at most 2 lines per text block, everywhere.
  - Inner pages may have more blocks, but each block stays at most 2 lines. Use lists, short blocks and accordions to carry depth (this keeps both the aesthetic and the SEO content).
- **Buttons:** 1–3 words, verb first ("Chat on WhatsApp", "Call now", "Send enquiry", "Explore solutions").

## 6.4 Shape, depth and spacing

- **Radius:**
  - buttons and inputs 12px
  - cards 20px
  - large panels and media 28px
  - pills not used
- **Shadows:** subtle and navy-tinted only.
  - `--shadow-sm`: `0 1px 2px rgb(10 31 68 / .06)`
  - `--shadow-md`: `0 1px 2px rgb(10 31 68 / .04), 0 12px 32px rgb(10 31 68 / .08)`
  - On hover a card goes from sm to md and lifts 4px. Never use hard or black shadows.
- **Borders:** 1px `--navy` at 8% opacity.
- **Spacing:**
  - 8px base scale
  - section padding 96–160px on desktop, 64–96px on mobile
  - container max 1440px, gutters 20px (mobile) → 32px (tablet) → 48px (desktop)
  - generous whitespace is part of the brand

## 6.5 Visual motifs (from the logo)

- Thin **circuit-trace lines** ending in small dots, in `--blue`.
- **Server LED dots**.
- One soft **swoosh arc**.
- A faint **technical grid** (1px lines at 4% opacity) behind the hero and story band.
- Use these as background and decoration only, never as clutter over content.

## 6.6 Forbidden (MUST NOT)

- Badges, ribbons, tags, "New"/"Hot" labels, star ratings, stock "trust" seals.
- Decorative icon rows.
- Visible placeholder notes, TODO text or lorem ipsum on any page.
- Carousels that auto-advance, autoplay video with sound, pop-ups, chat widgets other than WhatsApp, cookie walls.
- More than one primary (saffron) button per viewport.

# 7. AWARD-LEVEL REFERENCE PATTERNS

Borrow **patterns**, never assets or copy:

| Pattern | Seen on | Use here |
|---|---|---|
| Product presented as a hero object, lit on a clean field | Apple product pages | Hero rack render; product category heroes |
| Cursor-tracked spotlight borders on cards | Linear, Vercel | Solution and product cards |
| Pinned scroll story that assembles an object | Apple, Awwwards SOTD sites | "We build data centres" rack build-up |
| Faint technical grid and precise hairlines | Vercel, Stripe | Hero and story-band backgrounds |
| Masked line-by-line headline reveals | Most Awwwards winners | Section headlines |
| Calm, generous whitespace and strict type scale | Stripe, Linear | Everywhere |

# 8. HOME PAGE (sections in order)

1. **Invocation strip:** a 32px navy bar with the centred saffron "शिव सदा सहायते" SVG. Not sticky.
2. **Header** (section 5).
3. **Hero** (navy band, around 100svh on desktop):
   - **Left:**
     - eyebrow "IT INFRASTRUCTURE · NORTH INDIA"
     - headline (≤6 words, for example "Data centres, built right.")
     - one line of support text: "Sales, Solution, Services and Support for corporates and enterprises."
     - primary saffron CTA "Chat on WhatsApp", plus a secondary text link "Explore solutions"
   - **Right:** the 3D server-rack render (the LCP image, `priority`).
4. **4S strip:** four columns with numerals 01–04 (Sales, Solution, Services, Support), each a 2-word title and one line of text. No icons.
5. **Solutions:** short headline and five cards in a responsive grid (3+2 on desktop). Each card has a render, a name and one line of text, and the whole card links to its solution page.
6. **Data-centre story** (navy band, pinned scroll, the centrepiece):
   - Five steps: **Assess → Design → Supply → Install → Support**.
   - Each step has a title and one line of text.
   - An empty rack fills unit by unit as the steps advance (section 11).
7. **Products:** short headline, **8 featured categories** (`featured: true`) in a grid, and a text link "View all products".
8. **Why VIR:** four numerals with a 2–4 word title and one line each:
   - 13+ years' founder experience
   - dedicated installation teams
   - network AMC
   - North India coverage
9. **Brands we supply:** a single-line text marquee of brand names in navy at 40% opacity, which pauses on hover. Names come from `/data/brands.ts`. **// TODO: client to confirm brand list.**
10. **Founder's message** (navy band): founder photo in a circular frame with a thin blue ring, a two-line excerpt of the message, the name, and a link "Read more" to `/about`.
11. **Contact:**
    - **Left:** headline, both phones (tel: links), WhatsApp, email and address.
    - **Right:** the enquiry form (section 13).
12. **Footer** (navy):
    - wordmark logo
    - one line about the company
    - Solutions, Products and Company links
    - contact details, GSTIN
    - © line and Privacy link
    - social links only when `site.social` is non-empty

# 9. INNER PAGE TEMPLATES

**Solution page** `/solutions/[slug]`:
1. Hero with the solution render, an h1 and one line of text
2. "What we deliver": 4–8 capability blocks of up to 2 lines each, in a grid
3. Related product categories (cards)
4. Process: the same five steps, shown statically
5. FAQ accordion (4–6 questions)
6. CTA band: "Chat on WhatsApp" and "Call now"

**Product category page** `/products/[slug]`:
1. Hero with the render, h1 and one line
2. Product types grid (for example access, core, PoE and industrial switches): each with a render, a name and one line
3. Typical use cases, as a short list
4. Brands supplied (plain text)
5. Link to the related solution
6. FAQ
7. CTA band

**About:**
1. Hero
2. Company intro (two-line blocks)
3. Founder's message in full, with photo
4. The 4S explained
5. North India coverage on a stylised outline map of the northern states (static SVG)
6. Values (4 numerals)

**Services:** network AMC, installation, support process and FAQ, then a CTA.

**Contact:** form, phones, WhatsApp, email, address, and an embedded map loaded on interaction (click to load) to protect performance.

**Breadcrumbs** on all inner pages.

**WhatsApp pre-fill** on every page: "Hi VIR Integrated Solutions, I'm interested in {page name}."

# 10. CARD SPEC

- **Layout:** media on top (aspect 4:3, renders on a `--mist` or navy field), then the name (h3), then one line of text. The whole card is a single link.
- **Shape:** 20px radius, `--shadow-sm`, 1px hairline border.
- **Hover (pointer devices only):**
  - cursor-tracked spotlight on the border in `--blue`
  - lift 4px, shadow goes to md
  - the render scales to 1.04
  - the cursor label "View" appears at the pointer
- **No badges and no tags.**

# 11. MOTION DESIGN

**Principle:** a few signature moments, executed perfectly. Precision over spectacle.

**Motion tokens** (in `tokens.css` and `/lib/motion.ts`):
- **Durations:** fast 200ms · base 450ms · slow 800ms · story = scroll-linked
- **Easing:**
  - `expo-out` `cubic-bezier(0.16,1,0.3,1)` is the default
  - `in-out` `cubic-bezier(0.65,0,0.35,1)` for pinned transitions
- **Stagger:** 60–80ms
- **Reveal travel:** 24px

**Signature moments:**

1. **Hero "power-on"** (on load, under 1.6s total):
   - circuit traces draw in (stroke-dashoffset)
   - the LED dots light up in sequence
   - the headline reveals line by line with a mask
   - a soft light sweeps across the rack render
   - The headline text is in the HTML and visible to crawlers. The animation must not delay LCP.
2. **Mouse interaction in the hero** (pointer devices only): the rack render tilts toward the cursor (max 6°, spring-eased), and a soft radial spotlight follows the cursor and reveals the circuit grid.
3. **Data-centre build-up:**
   - The section is pinned for about 5 screen heights.
   - Each scroll step slides the next layer into the empty rack:
     1. patch panel
     2. switches
     3. servers
     4. firewall
     5. UPS
   - The steps and copy advance in sync. At the end, the rack's LEDs come on.
   - On mobile there is **no pinning**: the five steps stack vertically and each reveals on scroll.
4. **4S signal line:** a pulse of light travels 01 → 04 along a hairline when the strip enters the viewport.
5. **Magnetic CTAs:** primary buttons pull toward the cursor (max 8px) and settle back with a spring.

**Supporting motion:**
- masked headline reveals on every section
- cards fade up and stagger in
- the marquee speed responds slightly to scroll speed
- header transition on scroll
- accordions open and close with eased height
- subtle page transitions (cross-fade)
- product card images morph into the product page hero via the View Transitions API where supported, falling back to a cross-fade

**Motion rules (MUST):**
- Animate only `transform` and `opacity` (plus SVG stroke for the traces).
- Mouse effects only under `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion`: disable smooth scroll, pinning, tilt, magnetism, the marquee and reveals, and show the final states immediately.
- No custom cursor that replaces the system cursor. No scroll-jacking outside the one pinned story.
- Content must be fully readable and usable with JavaScript disabled.

# 12. IMAGES AND ASSETS

- **Style:** every product and solution visual is a **glossy 3D-style render, unbranded** (no OEM logos on devices). Consistent lighting, camera angle and colour grading (cool blue rim light).
- **Layered rack set:** an empty rack plus the 5 layers listed in section 11, all rendered from the same camera angle, with transparent backgrounds.
- **Image map:** map every slot in `/config/images.ts` so the client's renders can be swapped by editing one file. Until then, use free-licence placeholders (Unsplash or Pexels: data centre, server, network hardware) with consistent cool toning.
  - **// TODO: replace with final renders.**
- **Formats:** AVIF/WebP served via `next/image` with correct `sizes`. Keep 4K masters outside `/public`.
- **Logo:** `/public/brand/` holds the redrawn SVG set: horizontal lock-up (header), round badge (footer and about), and the icon mark (favicon, apple-touch, OG). Until it arrives, use a text wordmark "VIR INTEGRATED SOLUTIONS" in Sora.
- **Alt text:** meaningful on every image. Decorative SVGs get `aria-hidden`.

# 13. LEAD CAPTURE

**Form fields:**
- Name (required)
- Company (required)
- Phone (required, Indian format validation)
- Email (optional)
- Requirement (select: the 5 solutions, "Products / hardware supply", "Network AMC", "Other")
- City (optional)
- Message (optional)

The Requirement field is pre-selected from the page the visitor came from.

**Behaviour:**
- One submit button: **"Send enquiry"**.
- Validation on both client and server (zod). Hidden honeypot field plus a minimum fill-time check against spam.
- `/api/enquiry` sends the enquiry with Resend (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`).
  - If not configured, open WhatsApp with a pre-filled summary of the form.
  - **// TODO: client to provide DNS access for virintsol.com.**
- **Success state:** "Thanks, we'll call you within one business day." plus a WhatsApp button.
- **Links:** all phones are `tel:`, WhatsApp uses `wa.me`, email uses `mailto:`. Each fires its analytics event.

# 14. DATA MODEL

```ts
type Solution = {
  slug, name, eyebrow, headline, summary,        // summary ≤ 2 lines
  capabilities: { title, text }[],
  relatedProducts: ProductSlug[],
  faqs: { q, a }[],
  heroImage, cardImage,
  seo: { title, description, keywords: string[] }
}

type Product = {
  slug, name, featured, order, summary,
  types: { name, text, image }[],
  useCases: string[],
  brands: string[],                             // text only; TODO: confirm with client
  relatedSolution: SolutionSlug,
  faqs: { q, a }[],
  heroImage, cardImage,
  seo: { title, description, keywords: string[] }
}
```

- Write real, specific, accurate technical copy for capabilities, types and use cases.
- Brand lists and FAQ answers are drafts: add `// TODO: verify with client` in the data files, and show nothing on the page.

# 15. SEO

**Metadata:**
- `generateMetadata` on every page: a unique title (≤60 characters) and description (≤155 characters), canonical URL, Open Graph and Twitter cards.
- OG images generated with `next/og` in the brand style.

**Keyword map** (one primary target per page, in `/config/seo.ts`):

| Page | Target search |
|---|---|
| Home | "IT infrastructure company in Chandigarh / Mohali" |
| Data centre | "data centre setup / solutions Chandigarh" |
| Network & security | "network security solutions Mohali", "firewall dealer Chandigarh" |
| Surveillance | "CCTV installation Mohali", "biometric attendance system Chandigarh" |
| Power | "online UPS dealer Mohali", "server rack supplier Punjab" |
| Software | "web and app development company Mohali" |
| Products | "{category} supplier Chandigarh / Punjab" |
| Services | "network AMC Chandigarh", "IT AMC services Mohali" |

**Structured data (JSON-LD), built by helpers in `/lib/schema.ts`:**
- `Organization` and `ProfessionalService` (LocalBusiness) on Home and Contact: name, address, geo, phones, email, `areaServed` (Punjab, Haryana, Himachal Pradesh, Chandigarh, Delhi, Jammu & Kashmir, Uttarakhand, Uttar Pradesh, Rajasthan), founder.
- `Service` on each solution page and on Services.
- `ItemList` on the `/solutions` and `/products` index pages.
- `BreadcrumbList` on all inner pages.
- `FAQPage` where FAQs appear.
- **Do NOT use `Product` schema.** There are no prices or offers, so it would be invalid.

**On-page:**
- one h1 per page, semantic landmarks, descriptive slugs
- internal links between each solution and its products
- the business name, address and phone written identically everywhere (this must match the Google Business Profile)

**Site files:** `sitemap.ts` and `robots.ts`. Placeholders for Search Console verification. No `noindex` leaks.

**Performance:** Core Web Vitals is part of SEO. Section 17 enforces it.

# 16. RESPONSIVE: 1080p PRIMARY, MOBILE FIRST-CLASS

Code mobile-first. Treat **1920×1080 as the primary design canvas** and mobile as an equally polished experience, not a shrunken desktop.

## 16.1 Viewports (design and verify at every one)

| Device | CSS viewport (visible area) | Why |
|---|---|---|
| **1080p desktop, 100% scaling** | **1920 × ~950** | Primary canvas |
| **1080p laptop, 125% Windows scaling** | **1536 × ~730** | The most common real-world 1080p setup. Must look as intentional as 1920 |
| Laptop 1366 / 1440 | 1366 × ~650, 1440 × ~780 | Older office machines |
| Tablet | 768 × 1024, 1024 × 768 | |
| **Mobile** | **360 × 800**, 390 × 844, 412 × 915 | 360 is the most common Android width in India |
| Minimum | 320 | No breakage |

- **Breakpoints:** 640, 768, 1024, 1280, 1536, 1920.
- **Fluid scaling:** type and spacing use `clamp()`, scaling smoothly from 360px up to a cap at 1920px. Nothing scales further beyond 1920; extra width becomes margin.
- **No horizontal scroll** at any width from 320 to 2560px.

## 16.2 1080p rules

- **Above the fold:** at **both 1920×950 and 1536×730**, the hero shows in full: eyebrow, headline, support line, CTA and the rack render, with no scrolling needed to reach the CTA. Size the hero with `min-height: 100svh` and a sensible max (about 1080px), not a fixed height.
- **Render quality:** the hero render looks sharp on 1080p and on 2× displays. Provide `sizes` so 1920-wide screens get about a 1200px-wide image, not the 4K master.
- **Section composition:**
  - two-column layouts use the 1440px container
  - card grids are 3 or 4 columns at 1536+ (never 5+)
  - line length of body text stays at 60–75 characters
- **Pinned data-centre story:** the rack and step copy must both fit inside a 730px-tall viewport.

## 16.3 Mobile rules (MUST)

- **Hero:**
  - Order: text first, then the render (smaller, below the CTA).
  - The headline and CTA are visible in the first 800px screen.
  - On mobile, the LCP element is the headline text, so the render is lazy-loaded below it.
- **Navigation:**
  - The full-screen overlay menu turns the mega menus into accordions.
  - Focus is trapped inside the open menu, and the menu closes when the visitor navigates to another page.
  - Body scroll is locked while the menu is open.
- **Sticky bottom bar** (Call + WhatsApp):
  - respects `env(safe-area-inset-bottom)`
  - page content gets matching bottom padding so nothing hides behind it
- **Motion on mobile:**
  - no pinning, no tilt or magnetism, no Lenis smooth scroll (native scroll feels right on touch)
  - only light fade-up reveals and the 4S line pulse
  - GSAP modules that mobile doesn't use are not loaded there
- **Touch:**
  - targets at least 44×44px with 8px spacing
  - every hover effect has a visible or tap equivalent
  - no hover-only content
- **Forms:**
  - inputs are at least 16px font (prevents iOS zoom)
  - correct `type` and `inputmode` (`tel`, `email`)
  - `autocomplete` attributes
  - labels stay visible (no placeholder-only labels)
- **Layout:**
  - grids collapse to 1 column (cards) or 2 columns (small items like brand names)
  - no side-scrolling sections except an intentional, snap-scrolled card row
- **Images:** mobile gets appropriately sized AVIF/WebP via `sizes`. Target a total page weight on Home of **≤ 1.2 MB on mobile**.
- **Viewport units:** use `svh`/`dvh`, not `vh`, so mobile browser toolbars don't cause jumps or layout shift.
- **Text:** body at least 16px on mobile. Headlines still never exceed 2 lines at 360px; shorten the copy if needed, never shrink below the type scale.

# 17. QUALITY GATES (verify before every phase summary)

- `tsc --noEmit`, `eslint` and `next build` pass with zero errors and zero warnings.
- **Lighthouse** (mobile, home plus one solution and one product page):
  - Performance ≥ 90
  - Accessibility ≥ 95
  - Best Practices ≥ 95
  - SEO = 100
- **Core Web Vitals (lab):**
  - LCP < 2.5s
  - CLS < 0.05
  - INP-safe: no long tasks over 200ms caused by motion code
- **First-load JS:** ≤ 180 KB gzipped on Home, with motion libraries code-split.
- **axe:** zero serious or critical issues.
- **Keyboard:** full keyboard navigation of the menu, mega menus, accordions, form and mobile menu, with a visible focus ring in `--blue`.
- **Reduced motion:** verified with `prefers-reduced-motion: reduce`.
- **Rule checks:**
  - no hex values outside `tokens.css`
  - no third font
  - no badges
  - no visible TODO or placeholder text
  - no headline over 2 lines at 360px, 768px, 1536px or 1920px
- **Viewport screenshots:** at 1920×950, 1536×730, 1366×650, 768×1024, 390×844 and 360×800, for Home, one solution page, one product page and Contact. Review them for layout, fold position and spacing before each phase summary.
- **Mobile performance:** Lighthouse mobile runs use throttled 4G and a mid-range device profile, and Home page weight on mobile is ≤ 1.2 MB.

# 18. OUT OF SCOPE (do not build)

Blog, CMS, e-commerce or cart, prices, quote calculator, login, multilingual versions, chatbots, city landing pages, client logos or testimonials (planned for mid-2027).

# 19. BUILD ORDER

- **Phase 0:** logo SVG set and invocation SVG (separate task). **Stop.**
- **Phase 1:**
  - project setup, tokens, fonts, config files
  - layout shell: invocation strip, header with mega menus, footer, mobile bottom bar, floating WhatsApp button
  - the hero with power-on and mouse tilt
  - **Stop and summarise.**
- **Phase 2:**
  - data files
  - home sections 4–11, including the pinned data-centre story, cards and the marquee
  - **Stop.**
- **Phase 3:**
  - solution and product templates, About, Services, Contact
  - enquiry form and API route, WhatsApp pre-fill, analytics events
  - **Stop.**
- **Phase 4:**
  - SEO (metadata, JSON-LD, OG images, sitemap, robots)
  - 404 and privacy pages
  - the full quality-gate run with results reported
  - **Stop.**

Wait for my feedback between phases.
