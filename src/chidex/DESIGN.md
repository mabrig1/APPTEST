---
name: Chidex Phones & Accessories
description: Night-counter retail for a Nsukka phone shop — ink black, volt lime, ember orange.
colors:
  ink: "#0b100d"
  ink-2: "#131b16"
  ink-3: "#1c2620"
  volt: "#c6f135"
  volt-deep: "#a8d61a"
  ember: "#ff7a1a"
  paper: "#f5f6f0"
  paper-tint: "#ebeee3"
  card: "#ffffff"
  line: "#e3e6dc"
  mute: "#5d6a60"
  mute-on-ink: "#a4b1a7"
  whatsapp: "#25d366"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 92px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.055em"
  heading:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(28px, 4vw, 48px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.3
rounded:
  sm: "14px"
  md: "18px"
  lg: "22px"
  xl: "32px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  section: "clamp(64px, 9vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-ghost-on-ink:
    backgroundColor: "rgba(255,255,255,.07)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  product-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  chip-active:
    backgroundColor: "{colors.volt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
---

# Chidex — DESIGN.md

Scope: the `/chidex/` storefront in APPTEST only (`public/chidex/`). Other client sites in this repo have their own worlds.

## Overview

A phone-shop counter after dark: the ink-black shelf, the volt-green Oraimo packaging, the orange strap on a 1st Eagle power bank. The page sells real boxed stock and repairs to people in Nsukka who will finish the conversation on WhatsApp. Mode: **Persuade**. Real shop photography carries trust; one authored motion moment (the 3D phone charging from a power bank in the hero) carries the brand. Everything else is still.

## Colors

- **Ink `#0b100d`** is the night surface: header, hero, repair desk, visit card, footer. Never pure black.
- **Volt `#c6f135`** is the single action color: primary buttons, active filters, the charging fill on the 3D phone. It never appears as a glow or halo.
- **Ember `#ff7a1a`** is the secondary accent, used sparingly: the underline under "Get it fixed.", list icons in "Why Chidex", the power-bank strap in 3D.
- **Paper `#f5f6f0`** and **paper-tint `#ebeee3`** alternate the light sections. Cards are pure white with a 1px `line` inset border.
- Secondary text on paper is `mute #5d6a60` (≥ 5:1); on ink it is `mute-on-ink #a4b1a7`.
- WhatsApp green appears only on the floating WhatsApp button.

## Typography

- **Unbounded 800** for display, section headings and product titles: wide, round, confident — reads like shop signage. Tracking tightens with size (‑0.055em at display, never below ‑0.06em).
- **Manrope 500/700/800** for body, labels, prices and buttons.
- Fonts are self-hosted WOFF2 in `public/chidex/fonts/` (SIL OFL). No third-party font requests.
- Scale: 92 → 48 → 21 → 16 → 13. Functional text never below 11px.

## Layout

- Container `min(1240px, 100% − 40px)`; 28px gutters on phones.
- Sections breathe at `clamp(64px, 9vw, 112px)`; headings sit with the intro text to their right on desktop and stack on mobile.
- Hero: copy left, 3D scene right (stacked on mobile). Category grid is a six-tile bento built with named grid areas (power, charge, cable, audio, phones, repair).
- Catalogue: auto-fill grid, min 260px columns on desktop, two columns on phones.

## Elevation & Depth

- Shadows always carry an offset and soft blur: `0 18px 40px -18px rgba(11,16,13,.22)` for featured cards, `0 6px 14px -6px rgba(0,0,0,.45)` for buttons on ink.
- Real depth lives in the 3D hero only (three.js, ACES tone mapping, room environment, warm and cool rim lights, soft contact shadow).
- No glass, no backdrop blur, no colored glows, no grid-line backgrounds.

## Shapes

- Pills (999px) for every button, chip and filter.
- 22px radius for featured cards and bento tiles, 18px for catalogue cards, 32px for the visit card.
- Photos are cropped to the frame with `object-fit: cover`; never masked into circles or blobs.

## Components

- **Primary button:** volt fill, ink text, pill, 14×22 padding, lifts 2px on hover.
- **Ghost button (on ink):** 7% white fill with a 1px 22% white inset ring.
- **Featured product card:** shop photo (4:3.4) with brand badge and optional warranty badge, spec list with rotated volt-deep square bullets, footer with "Ask on WhatsApp" and an add-to-enquiry button.
- **Catalogue card:** photo marked "Shop photo", or an ink tile with a Lucide line icon when no photo exists. "Price on request" / "Free check first", plus an Enquire / Request button that turns volt once added.
- **Enquiry drawer:** right-side dialog; builds a WhatsApp message from the list; keeps the delivery demo with consented camera proof.
- **Enquiry battery (signature detail):** the header Enquiries button carries a small battery that fills one fifth per item (full at 5). Adding an item shows a dark toast with the same battery, the item name and "View list". Delight comes from the product world (charging), never confetti.
- **Repair fault buttons:** each fault in the repair desk is a button that adds that repair to the list; a volt ring and filled plus show it was added.
- **Touch targets:** every control is at least 44px tall.
- **Illustration tag:** every AI-generated workshop image carries a small "Illustration" label.

## Do's and Don'ts

**Do**
- Use real photos from the shop for products; keep brand names exact (Oraimo, itel, 1st Eagle, Reyrock, Tucas).
- Keep prices "on request" until the owner confirms them; mark unknown facts "to be confirmed".
- Keep one motion moment (the 3D hero). Respect `prefers-reduced-motion` (render the scene still).
- Theme browser surfaces: volt `::selection`, ember caret, dark scrollbar.

**Don't**
- No eyebrow/kicker labels above headings, no 01/02/03 section numbers.
- No hero-metric rows (big number + small label), no scrolling marquees, no pulsing dots.
- No colored glow shadows or radial spotlight gradients.
- No icon-in-a-tile stacked above a heading; put icons inline with the heading.
- Never pass AI illustrations off as Chidex staff or premises.
