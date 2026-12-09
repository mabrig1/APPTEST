# APPTEST — Business App Proposal Platform

By **MABRIG Technologies**: https://www.mabrigkorie.org

APPTEST displays one active client prototype at a time. Show the client a mobile-friendly clickable business concept, receive feedback, develop their approved real application on its **own domain**, then privately archive and replace the active prototype.

**First showcase:** BOSAL STORES (No 12 Hill Top, opposite Trinity Lodge, Nsukka, Nigeria; owner AGBO SALVATION, O.). Products are illustrative; no stock, actual prices or payments are connected.

## Working features

- Public marketing page, interactive client storefront, proposal studio and handover guidance.
- Search, category filters, demo-only basket, WhatsApp enquiry drafts.
- Local business proposal designer with four starter business templates, instant previews and JSON export/import.
- Cloudflare Worker static-assets layout: public assets under **public/**, Worker API router under **worker/**, reusable private handlers under **functions/**.
- Optional owner-protected OpenRouter AI draft endpoint, hardcoded to **openrouter/free**.
- Optional Resend email enquiry endpoint with Cloudflare Turnstile server verification and consent.
- Fail-closed integrations: demo remains available without secrets; email/AI disabled until ready.

## Run locally

Requires Node.js 20+, no runtime dependencies.

    node --check public/app.js
    node --test tests/*.mjs
    npx wrangler pages dev public

Static files are inside **public/**. Do not expose repository root as the publishing directory.

## Cloudflare setup

Follow **docs/CLOUDFLARE_SETUP.md** before using API keys or connecting GitHub. This change only prepares deployment; it does not create a project, change DNS, configure actual secret values, incur a provider charge, merge or deploy.

## Business security boundaries

The public proposal studio is **local to your browser only**, not a private admin service or shared order database. Owner-only AI access requires a secure token, but studio edits cannot publish automatically. No payments or orders are processed. Never commit sensitive data, private briefs, API keys or customer records. Public Git history persists even after replacing the demonstration client.


### Current deployment target / API onboarding

The intended domain is **https://apptest.mabrigkorie.org** (requires Cloudflare Pages custom-domain attachment). A safe, commit-ready non-secret environment template is at **config/env.example**. Owner-only API connectivity testing will be available in the Proposal Studio after you set APPTEST_ADMIN_TOKEN securely in Cloudflare; OpenRouter/Resend are disabled until their real credentials and verification settings are added.

Quick API setup and copy-ready test commands are in docs/CLOUDFLARE_SETUP.md under **Copy-ready non-secret settings** and **Test the API**.

**Production deployment fix:** See [docs/WORKERS_DEPLOY.md](docs/WORKERS_DEPLOY.md). The connected app is a Cloudflare Worker using `npx wrangler deploy` (not a Pages project). The PR includes the real Worker entrypoint, assets directory, and a bundling dry-run in CI.

## BOSAL STORE storefront demonstration (November 13, 2026)

- **BOSAL STORE** is the initial landing page at the root domain, not the APPTEST marketing overview.
- **BOSAL RESTAURANT** is a separate shopping department with Nigerian rice meals, soups and swallow, grills, snacks and drinks.
- **211 illustrative entries**: 176 supermarket goods, 35 restaurant menu items, 24 categories; sample pack sizes, descriptions, naira prices and labels.
- Category filters, text search, price/name sorting, show-more pagination, mixed store-and-restaurant basket, demonstration WhatsApp enquiry, responsive product cards.
- APPTEST and MABRIG Technologies remain available as the underlying proposal service, editor, and footer credit. The first page sells the client's brand.

**Honesty and safety:** These are **demo prices and proposed stock**, not verified BOSAL inventory or live orders. The shop is for client review before owner approval. Product images are illustrative icons until approved packshots are provided; WhatsApp produces a sample enquiry, not an order confirmation. No real payment or account collection exists.

## Chidex storefront v3 (December 6, 2026)

- Full redesign of **/chidex/**: dark hero with product collage, brand marquee, category bento grid, "Fresh on the counter" cards built from the owner's own shop photos (Oraimo ZB-790, 1st Eagle E40 40,000mAh, itel 20,000mAh, Reyrock S-170 120W, Oraimo CandyLine 2, itel V-series), searchable catalogue, repair desk, visit section.
- All assets are local (no Wikimedia calls): photos in `public/chidex/img/` (WebP), fonts Unbounded + Manrope (SIL OFL) in `public/chidex/fonts/`, Lucide icons (ISC) inlined as an SVG sprite.
- Enquiry list sends a typed-out WhatsApp message. Set `WHATSAPP_NUMBER` at the top of `public/chidex/store.js` once the owner confirms the number; until then wa.me opens without a recipient.
- Workshop scenes are AI-generated and labelled "Illustration" on the page. Prices stay "on request"; address and opening hours are marked "to be confirmed".

### Design and test skills (December 6, 2026)

Installed for Claude Code under `.claude/skills/` (each folder keeps its upstream licence):

- **impeccable** ([pbakaus/impeccable](https://github.com/pbakaus/impeccable), Apache-2.0): design audit/critique/polish. Run its detector with `sh .claude/skills/impeccable/scripts/impeccable detect --json public/chidex/index.html public/chidex/store.css public/chidex/store.js`. The Chidex page went from 29 findings to 0.
- **playwright-cli** ([microsoft/playwright-cli](https://github.com/microsoft/playwright-cli), Apache-2.0): browser automation. Browser tests live in `tests/e2e/` (`npm i --no-save @playwright/test && npm run test:e2e`); they are not part of offline CI.
- **threejs-*** ([CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills), MIT): used for the 3D hero.
- **Awesome DESIGN.md** ([VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)): format followed by `src/chidex/DESIGN.md`; product facts live in `src/chidex/PRODUCT.md`.

**3D hero:** source `src/chidex/hero3d.src.js`, bundled to `public/chidex/hero3d.js` (three.js r187, ~145 KB gzipped, lazy-loaded; the photo collage stays as the fallback when WebGL is missing or Data Saver is on; reduced-motion users get a still render). Rebuild:

    mkdir -p /tmp/h3 && cd /tmp/h3 && npm i three esbuild
    NODE_PATH=/tmp/h3/node_modules npx esbuild <repo>/src/chidex/hero3d.src.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile=<repo>/public/chidex/hero3d.js

## New System Pharmacy proposal

- `/newsystempharmacy/` is a branded, isolated static demo adapted from [PharmaRx](https://github.com/mabrig1/PharmaRx-Modern-Digital-Pharmacy).
- Product catalogue, demo checkout, pharmacist enquiry, refill planner, stock and expiry review, tracking and local admin. No actual medicines are sold; no real patient information, prescriptions, payments or messages are collected. Stock, prices, and storefront imagery are illustrative. Address, licensing and contacts require owner verification before any real launch.
