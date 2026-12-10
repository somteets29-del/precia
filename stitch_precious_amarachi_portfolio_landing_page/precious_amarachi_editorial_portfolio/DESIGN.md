---
name: Precious Amarachi Editorial Portfolio
colors:
  surface: '#fff7fa'
  surface-dim: '#efd1ee'
  surface-bright: '#fff7fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ffeffb'
  surface-container: '#ffe7fd'
  surface-container-high: '#fedffd'
  surface-container-highest: '#f8d9f7'
  on-surface: '#27152a'
  on-surface-variant: '#4e444c'
  inverse-surface: '#3e2940'
  inverse-on-surface: '#ffebfc'
  outline: '#7f747d'
  outline-variant: '#d1c2cd'
  surface-tint: '#7e4c80'
  primary: '#320537'
  on-primary: '#ffffff'
  primary-container: '#4a1d4e'
  on-primary-container: '#bc84bc'
  inverse-primary: '#efb3ee'
  secondary: '#615f50'
  on-secondary: '#ffffff'
  secondary-container: '#e7e3d0'
  on-secondary-container: '#676556'
  tertiary: '#161d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#293300'
  on-tertiary-container: '#909d5d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd6fb'
  primary-fixed-dim: '#efb3ee'
  on-primary-fixed: '#330638'
  on-primary-fixed-variant: '#643567'
  secondary-fixed: '#e7e3d0'
  secondary-fixed-dim: '#cbc7b5'
  on-secondary-fixed: '#1d1c11'
  on-secondary-fixed-variant: '#49473a'
  tertiary-fixed: '#dbeaa2'
  tertiary-fixed-dim: '#bfcd89'
  on-tertiary-fixed: '#171e00'
  on-tertiary-fixed-variant: '#404b15'
  background: '#fff7fa'
  on-background: '#27152a'
  surface-variant: '#f8d9f7'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 4.5rem
    fontWeight: '600'
    lineHeight: 5rem
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 2.75rem
    fontWeight: '600'
    lineHeight: 3.25rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 3rem
    fontWeight: '500'
    lineHeight: 3.5rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 2rem
    fontWeight: '500'
    lineHeight: 2.5rem
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 2rem
    fontWeight: '500'
    lineHeight: 2.5rem
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.75rem
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.625rem
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.375rem
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: 1.25rem
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.08em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 5rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1.5rem
  space-lg: 2.5rem
  space-xl: 4.5rem
---

## Brand & Style

The design system establishes a high-fashion, editorial aesthetic tailored for a multidisciplinary creative director, social media manager, and brand designer. It balances regal poise with approachable warmth, projecting artistic mastery, intentional curation, and refined simplicity. 

Drawing from contemporary luxury editorial publications and minimalist digital ateliers, the aesthetic favors generous whitespace, stark contrast, and sculpted geometry. Content is treated as art in a gallery—framed deliberately with vast expanses of warm negative space, crisp hairline dividers, and fluid micro-interactions. The tactile rhythm invites deliberate contemplation rather than frantic scanning, instantly setting the creator apart as an authoritative tastemaker.

## Colors

The palette is strictly dual-toned with tonal extensions to preserve editorial clarity:
- **Primary (`#4A1D4E` - Deep Plum):** The anchor of authority, drama, and luxury. Used for high-impact display typography, primary call-to-action buttons, high-contrast borders, and rich accent moments.
- **Secondary / Canvas (`#FFFAE7` - Creamy Ivory):** The warm, luminous foundation. Replaces harsh sterile whites to evoke tactile, high-grade museum paper. Surfaces, cards, and primary viewports inherit this warmth.
- **Neutral / Muted (`#735B74` - Plum Ash):** A mid-tone derived from the primary plum, applied exclusively to secondary copy, metadata, captions, and understated hairline rules to maintain contrast without breaking the palette's harmony.

Color rules:
- Avoid stark pure black (`#000000`) or cool pure white (`#FFFFFF`). All light and dark values stem strictly from the Plum and Cream axis.
- Interactive states reverse or slightly shift luminance: Plum buttons adopt soft ivory focus rims; ivory interactive tiles use hairline plum borders.

## Typography

The typographic hierarchy pairs high-contrast editorial drama with contemporary geometric clarity:
- **Playfair Display:** Chosen for its sculptural letterforms, delicate hairlines, and classical editorial presence. Used for hero titles, section headlines, pull-quotes, and case study titles. Display styles employ tight negative tracking to maintain density and elegance.
- **Plus Jakarta Sans:** Chosen for its clean legibility and subtle contemporary curvature, creating an approachable counterpoint to the dramatic serif. Used for running body copy, captions, and navigation labels.
- **Micro-labels and Overlines:** Styled in uppercase with generous tracking (`0.06em` to `0.08em`) to delineate sections, dates, tags, and metrics with architectural precision.

## Layout & Spacing

The system adopts a 12-column fluid grid system pinned inside a luxury max-width container of `1440px`.

- **Desktop (1024px+):** 12 columns, 40px (`2.5rem`) gutters, and 80px (`5rem`) outer canvas margins. Generous vertical section padding scales between 72px (`4.5rem`) and 120px to allow individual case studies breathing room.
- **Tablet (768px - 1023px):** 8 columns, 24px (`1.5rem`) gutters, and 40px (`2.5rem`) margins. Multi-column imagery reflows gracefully to 2-column or stacked formats.
- **Mobile (Below 768px):** 4 columns, 16px (`1rem`) gutters, and 20px (`1.25rem`) margins. Horizontal padding tightens while maintaining generous vertical breathing room between narrative blocks.

Grid discipline:
- Full-bleed portfolio showcases may break out of the 12-column structure to span the entire screen width, bordered by hairline dividers.
- Content groupings adhere strictly to multiples of the core 8px rhythm.

## Elevation & Depth

To preserve the clean editorial identity, depth is conveyed through **tonal framing and atmospheric diffusion**, never via heavy drop shadows:
- **Canvas & Card Layers:** The background canvas sits at `#FFFAE7`. Floating surface cards use subtle tone shifts or pure 1px hairline borders (`rgba(74, 29, 78, 0.12)`) on `#FFFAE7` surfaces.
- **Ambient Diffusion:** When cards or interactive elements lift on hover, use an ultra-diffused, plum-tinted ambient glow:
  - Base state: No shadow, crisp 1px stroke.
  - Hover state: `0 20px 40px -15px rgba(74, 29, 78, 0.08)`.
- **Modals & Overlays:** Backdrop blur (`backdrop-filter: blur(12px)`) combined with a translucent Plum overlay (`rgba(74, 29, 78, 0.4)`).

## Shapes

The design system pairs pill-shaped interaction targets with soft, organic container cards:
- **Level 3 (Pill-shaped):** Interactive controls—including buttons, filter chips, tags, and search inputs—use full pill profiles (`rounded-full` / `9999px`).
- **Cards & Visual Containers:** Case study feature cards, testimonials, and media containers use large rounded corners (`rounded-lg: 2rem` or `rounded-xl: 3rem`) to evoke an organic, modern elegance that offsets the sharp serif typography.
- **Media Assets:** Imagery and video viewports adopt the card's outer radius, maintaining absolute visual consistency.

## Components

### Buttons
- **Primary:** Full pill radius (`9999px`), solid Deep Plum (`#4A1D4E`) background, Creamy Ivory (`#FFFAE7`) text, `Plus Jakarta Sans` medium/semibold. Padding: `14px 32px`. Hover: 2% brightness reduction with a smooth `-2px` translateY.
- **Secondary / Ghost:** Full pill radius, transparent background, 1.5px solid Deep Plum border, Deep Plum text. Hover: Solid Deep Plum fill with Creamy Ivory text transition (300ms ease).
- **Icon / Text Link:** Uppercase with `0.08em` letter spacing, accompanied by a directional hairline arrow (→) that shifts 4px rightward on hover.

### Chips & Tags
- Used for service categories (e.g., "Social Strategy", "Visual Identity", "Content Direction").
- Full pill radius, 1px solid border in `rgba(74, 29, 78, 0.15)`. Background is transparent or subtle plum-tinted wash (`rgba(74, 29, 78, 0.04)`). Text in Plum Ash or Deep Plum, `label-sm`.

### Input Fields
- Text inputs and message areas feature pill (single-line) or `1.5rem` roundedness (textarea).
- Background: `#FFFAE7`. Border: 1.5px solid `rgba(74, 29, 78, 0.2)`. Focus: 1.5px solid `#4A1D4E` with an optional `0 0 0 3px rgba(74, 29, 78, 0.1)` outline.
- Labels sit outside the field in `label-sm`, uppercase, Deep Plum.

### Cards & Case Study Teasers
- **Editorial Project Card:** Outer container with `2rem` roundedness, 1px perimeter border (`rgba(74, 29, 78, 0.08)`). Top aspect-ratio visual block with inset padding, followed by metadata tags, Playfair headline, and brief narrative snippet.
- **Service Offering Card:** Soft ivory card with plum border, featuring a large serif index number (e.g., `01`, `02`), followed by headline and bulleted capabilities list.

### Lists & Navigation
- **Navigation Bar:** Fixed or sticky floating pill or clean top bar with ivory background blur (`rgba(255, 250, 231, 0.85)`).
- **Service Accordion / Lists:** Hairline dividers (`1px solid rgba(74, 29, 78, 0.15)`) separating numbered capabilities. On row hover, title gently shifts right while an arrow or preview indicator rotates 45 degrees.

### Checkboxes & Radio Buttons
- Custom circular/pill form factors. Deep Plum fill with Creamy Ivory checkmark icon when selected.