# DESIGN.md — The Wariso Official Band Website

## 1. Overview & Brand Identity
- **Project Name:** The Wariso (`THE WARISO`)
- **Category:** Official Band Website, Stage Archive, Lineup Showcase & Photo Gallery
- **Brand Persona:** Energetic, modern, moody-yet-vibrant live stage atmosphere. Established 2024 (High School Band, Purwokerto).
- **Language:** Indonesian (`id`) with English band/stage accents (`WELCOME TO THE WARISO`, `STAGE ARCHIVES`, `THE LINEUP`).
- **Contact & Socials:**
  - Email: `thewarisoband@gmail.com`
  - Instagram: `@thewariso_`
  - WhatsApp: `+62 895-3850-54592`

---

## 2. Visual Theme & Atmosphere
- **Theme Mode:** Dark Mode first (`#030305` deep obsidian stage background).
- **Aesthetic Style:** Dark Glassmorphism + Crimson Neon Stage Lighting (`#ff2a54`).
- **Background Atmosphere:**
  - Deep `#030305` canvas with subtle flowing crimson-red contour/wave lines (`FluxLines` WebGL shader) and a soft dark radial vignette so foreground typography and glass cards stay sharp and legible.
- **Surface Treatment (`.glass-panel` / `SpotlightCard`):**
  - Translucent dark glass (`rgba(13, 13, 18, 0.75)` / `bg-white/[0.04]`) with `backdrop-filter: blur(20px)`, crisp `1px solid rgba(255, 255, 255, 0.1)` border, and subtle cursor-tracking crimson radial spotlight inside cards.
  - Card hover states stay calm and refined: subtle upward lift (`-translate-y-1.5`) and neutral border brightening (`rgba(255, 255, 255, 0.2)`) without harsh red outlines.

---

## 3. Color Palette & Roles
| Role | Hex / Value | Usage |
|---|---|---|
| **Background Base** | `#030305` | Page canvas & deepest layer |
| **Surface Glass** | `rgba(15, 15, 20, 0.65)` | Cards, navbar, modals, admin panels |
| **Surface Elevated** | `rgba(25, 25, 32, 0.85)` | Hovered cards & active containers |
| **Primary Accent (Crimson)** | `#ff2a54` | Primary CTAs, active indicators, logo accent, timeline dots |
| **Accent Hover / Soft Rose** | `#ff4d70` / `#ff8fa3` | Secondary highlights, eyebrow labels, gradients |
| **Text Primary** | `#ffffff` | Headings, names, active links |
| **Text Body / Muted** | `#a1a1aa` / `#71717a` | Descriptions, metadata, captions |
| **Border Subtle** | `rgba(255, 255, 255, 0.08–0.15)` | Card dividers, glass edges, inputs |

---

## 4. Typography Rules
- **Display Font:** `Syne` (Google Font, bold `700` to extra-bold `800`, tight tracking `-0.02em` to `-0.03em`).
  - Used for brand wordmark (`THE WARISO`), hero `<h1>`, section headings, member names, event titles, and large watermark numerals (`01`, `02`, `03`).
- **Body Font:** `Outfit` (Google Font, weights `400–600`).
  - Used for descriptions, metadata, navigation links, buttons, and admin forms.
- **Text Treatments:**
  - `.text-gradient`: `linear-gradient(to right, #ffffff, #a1a1aa)`
  - `.text-gradient-primary`: `linear-gradient(135deg, #ff8fa3, #ff2a54)`
  - `.section-tag`: `12px`, uppercase, `letter-spacing: 0.2em`, bold `#ff4d70` eyebrow label (clean text without pill boxes).

---

## 5. Component Stylings & Motion Language
- **Navbar:** Sticky top glass header (`rgba(3, 3, 5, 0.75)` + `backdrop-blur-xl`), `THE WARISO` logo on left (`THE` white, `WARISO` `#ff2a54`), 4 uppercase links (`HOME`, `EVENTS`, `MEMBERS`, `GALLERY`) with `#ff2a54` active underline, mobile hamburger drawer.
- **Buttons:**
  - Pill-shaped (`rounded-full`).
  - Primary & Secondary CTAs use interactive hover fill + sliding arrow (`InteractiveHoverButton`) without leading dots.
- **Hero Visuals:**
  - Interactive 3D mouse-tilted band photo (`TiltedCard`, `4:3` landscape ratio, no inner zoom, no text overlay).
  - Two smoky glassmorphic floating stat badges (`Est. 2024 / School Band` & `5+ / Live Shows`) with gentle vertical floating motion.
- **Interactive Motion:**
  - `RotatingText` pill right under Hero title (`Cover Songs`, `Live Anthems`, `Stage Performs`, `Memorable Experience`).
  - `BlurFade` scroll entrance on gallery/cards.
  - `AccordionGallery` for bottom portal navigation & event stage lineup (desktop horizontal GSAP flex expansion, mobile vertical tap-to-expand).
  - Grayscale-to-color hover on marquee thumbnails.

---

## 6. Page Architecture & Layout Blueprint
1. **Home (`/`):**
   - **Hero (7:5 Split):** Uppercase 2-line `WELCOME TO / THE WARISO`, `RotatingText` sub-headline, short intro, 2 CTA pills (`Live Performances`, `Explore Gallery`), `TiltedCard` band photo + 2 floating stat badges.
   - **Band Story (3-Col Grid):** `01 Siapa The Wariso?`, `02 Genre & Karakter`, `03 Misi & Visi` with large right-aligned watermark numbers.
   - **Infinite Marquee:** Full-width horizontal scrolling strip of grayscale stage/rehearsal photos turning full color on hover, clickable to `/gallery`.
   - **Milestones Timeline:** Alternating vertical timeline (`Awal 2024` → `Februari 2025`) with glowing `#ff2a54` nodes.
   - **Lineup Preview (5-Col Grid):** Portrait cards of Aziz, Fahri, Galang, Haniin, Lail linking to `/members/[id]`.
   - **Portal Navigation (`AccordionGallery`):** 3 expanding panels (`01 STAGES`, `02 LINEUP`, `03 ARCHIVE`) with watermark numerals.
2. **Events (`/events`):**
   - Alternating left/right full-bleed split cards (`5:7`), combined `DATE • LOCATION` eyebrow, large stage number (`01–03`), title, description, simple `Lihat Detail & Dokumentasi →` text CTA.
3. **Event Detail (`/events/[id]`):**
   - Back button pill → Full-bleed split stage card (`photo` left, `DATE • LOCATION`, number, title, `Tentang Event Ini` right) → Documentation grid with fullscreen swipeable Lightbox → **Stage Lineup Accordion** at bottom (all panels slim/collapsed with thin gray overlay by default; hovering/tapping expands panel, removes gray overlay, and reveals only member name & stage role).
4. **Members (`/members`):**
   - 3-column grid of portrait `SpotlightCard`s (`hover:-translate-y-1.5`), clean photo (no floating role pill), bottom bar with Name + Role on left and circular social icon buttons on right.
5. **Member Detail (`/members/[id]`):**
   - Back button pill → Full-bleed split card (`5:7`, `md:h-[400px]`, face-centered crop) with Name + watermark number, `BERGABUNG 2024` & `PERAN / POSISI`, hairline divider, `Tentang {Name}`, and `Follow {Name} on` circular icon buttons that expand into solid `#ff2a54` pills on hover/tap → *Panggung Bersama The Wariso* 3-card row → symmetrical Prev/Next member pills.
6. **Gallery (`/gallery`):**
   - Pinterest-style Masonry (`columns-2` mobile up to `columns-4` desktop) preserving natural aspect ratios, subtle bottom gradient + blur caption on hover, swipeable fullscreen Lightbox.
7. **Admin (`/admin` & `/loginadmin`):**
   - Glassmorphic Magic Bento dashboard (`Ringkasan`, `Kelola Members`, `Kelola Events`, `Kelola Galeri`) with TiDB MySQL & Cloudinary direct upload.

---

## 7. Responsive & Mobile Guidelines
- Zero horizontal overflow (`overflow-x-clip`).
- Keep floating Hero badges inside photo bounds on `< 640px`.
- 2-column Masonry on mobile (`columns-2`) with captions visible cleanly and bottom-thumb Lightbox controls + touch swipe.
- Mobile Accordion panels stack vertically with clear tap-to-open behavior.
- Admin tables use horizontal scroll containers (`min-w-[560px]`) so columns stay readable on phones.
