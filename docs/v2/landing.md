# One-page landing and pricing — decisions and plan

Status: **Built on 12 Dec 2026 after the owner said "ابنِ الصفحة". Checked locally (tests, type check, build, browser in German and Arabic, desktop and phone, light and dark). Published on the owner's word the same day. The Dashboard data steps below are still open.**

**Owner's condition for the build:** the Design Lab only shows the idea and the order. The real page must use the current site's own components and effects exactly as they are — the buttons as they look and move today (glow, icon circle, arrow), the header, the hero's dot grid and typed word, card light, reveal on scroll, portrait tilt — and be built with more creativity than the Lab, not as a copy of its simplified look.

This is a frontend-and-content change with no new backend. Adapted order: wording → Design Lab → owner approval → production frontend → Dashboard data → verification → push only on the owner's word.

## Owner communication — mandatory

Very simple Arabic, outcome first, as in `AGENTS.md`.

## Why

The owner no longer believes in the two fixed packages ("Gefunden werden" 999 €, "Vertrauen gewinnen" 1.499 €). Their names are marketing promises; he sells a technical solution, not customers or rankings. He finds clients himself and sends them the link, so the site's job is to show he is real and serious. He wants to be seen as one person, generally available, not as "Webdesign Erfurt".

## Decisions (owner, 12 Dec 2026)

| Topic | Decision |
|---|---|
| Structure | **One landing page** holding everything, short and easy to remember. |
| Positioning | General. No industry focus, no "Webdesign Erfurt" pages. A person, not an agency. |
| What is offered | Website · website with a system behind it (dashboard, leads, booking, forms, professional e-mail) · custom platform. He sells whatever the client needs. |
| Prices | No packages, no fixed prices. One anchor for a website only: **buy from 1.000 € · rent from 35 € / month**. Everything else **on request**. Numbers may change later. |
| Voice | Warm and close, explains calmly and simply. About the client, not a biography. No sales language, no promises of customers or Google positions. |
| Portrait | The current portrait stays. |
| First action | **Write a message** (form) is the main button. WhatsApp second. Booking a free call third. **No phone-call button.** |
| Blog and Work | Stay as their own pages, reached by small footer links. |
| Never mention | Anything about the owner's other employment. |
| Look (owner, after the first Design Lab) | He approved the overall design. It must keep the current site's character and effects: dot grid behind the opening, floating header, light/dark switch, typed word in the headline, button glow, card light, portrait in front of the moving blob. Production reuses the real components and CSS, not copies. |
| "I am a developer, not a salesman" | Stays, on a blue gradient band. The owner likes it because it is true of him. |
| Booking | Shown as its own band with the next free times, as on the current home page. |
| Questions and articles | A short FAQ in his voice (no marketing or SEO promises, works outside Germany, tells you when you need nothing) and three blog posts are shown on the page. |
| Social accounts | The owner's links from Dashboard → Content are shown in the footer. |
| Public AI assistant | The owner finds it too much for this page; recommended and assumed: hidden on the public site, code and Dashboard setting kept. Confirm before production. |

Options considered and not chosen: three "from" tiers with public prices; no number at all; rent as the main offer; per-industry packages (possible later, once it is clear where clients come from).

## Page order

1. Opening: portrait, name, one sentence on what he builds, "write to me".
2. What I build: three short lines.
3. Two real examples: the course platform `drmohsmadi.com` and his own system.
4. Price: the website line, the rest on request after a free, non-binding talk.
5. How it works: three steps.
6. Booking band with the next free times.
7. Questions people often ask (six, as an accordion).
8. Three blog posts and a link to all of them.
9. Contact: the form first, then WhatsApp and a link to booking.
10. Footer: social links, then small links to Blog, Work, Impressum, Datenschutz.

## Design Lab

`https://claude.ai/artifact/NJfbgrcvhU4iYhHD23kY3J` — private to the owner, nothing in the repository. Desktop and phone artboards, German / English / Arabic (RTL), light and dark, working form states. Second version (same day) added the owner's requests listed above; its booking times and blog titles are examples. It keeps the accepted identity: the blue `#355cff`, Space Grotesk, Fraunces, Readex Pro, and the portrait in front of the moving blob.

## Open points for the owner

- May the course platform's client be named publicly on the page? (The price for that project is not agreed yet.)
- The line "I work alone and with AI tools, so it stays affordable" — keep or drop.
- The promise of a reply "usually within one working day" — true enough to print?
- WhatsApp number: taken from the owner's links in Dashboard → Content; the live list has GitHub, Instagram and Website only, so the owner must add WhatsApp.
- The three live blog posts are about Erfurt and the old prices; they need a review before they are shown under the new positioning.

## Production plan (after approval)

- **Home page**: rebuild `src/frontend/pages/public/home/` around the approved order, reusing `PortraitBlob`, `BookingBand`, the existing contact form (TanStack Form, same contract and Turnstile), `PriceLine`, `SocialIcon`.
- **Wording**: `src/frontend/content/{de,en,ar}.ts` and `types.ts`; remove every mention of packages, "feste Preise" and "ab 999 €". The content registry (`content.registry.ts`) follows the changed keys.
- **Removed pages, each answering 301 to the home page**: `/services`, `/services/$slug`, `/about`, `/faq`, `/stack`, `/contact`, `/webdesign-erfurt` and its industry pages (with `industries.de.ts`). The 301 pattern is in `src/frontend/routes/$lang.services.$slug.tsx`.
- **Kept as they are**: `/blog`, `/work`, `/booking/*`, `/impressum`, `/datenschutz`, the Dashboard, the plan-tab code (unused, not deleted), the two PDFs in `docs/services/`.
- **Navigation and footer**: a short menu that jumps to the page's sections; remove the `tel:` link from `SiteFooter.tsx`.
- **Search data**: `structured-data.ts`, `servicePrices` in `site.ts` (websites 1000, shopify none), `staticPaths` in the sitemap route. Check the public assistant links to no removed page.
- **Dashboard data, by the owner's session**: unpublish the two packages (hide, not delete); a `websites` service "from 1.000 €" with the rent sentence in its text; a new "website with system" service on request; `shopify` to on request; replace the overridden wording in Content; correct old prices in the three blog posts.
- **Verification**: typecheck, tests (content, new page, the 301s), build, then the real browser in `/de`, `/en`, `/ar`, desktop and phone, dark mode; send the form (success, error, no double send), WhatsApp, booking, old addresses; no 999 / 1.499 / package name left in the structured data.

## What was built (12 Dec 2026)

- The home page is the one-page landing: opening (the site's own typed display line, portrait, dot grid), the blue "developer, not salesman" band, three build cards, the projects from Dashboard → Projects, the price panel, the four process cards, the booking band, six questions, the three newest posts, and the real contact form with booking and e-mail beside it.
- All its wording lives in `src/frontend/content/landing.{de,en,ar}.ts`, a new `landing` branch of the copy. Not `home.*`: the Dashboard holds saved `home.*` texts with the retired packages, which would otherwise come back. Since 13 Dec 2026 the owner edits it in Dashboard → Content → **Home page** (see `docs/v2/content.md`).
- `/services`, `/services/*`, `/about`, `/faq`, `/stack`, `/contact`, `/webdesign-erfurt` and its industry pages answer with a permanent move (301) to the matching home section (`src/frontend/lib/landing-redirect.ts`). Their page code and copy are still in the repository, unused.
- The header menu jumps to the sections, and its button is "write to me". The phone menu also has Blog and Work. The footer shows the profile links as icon buttons, Blog, Work and the legal links, and no phone number.
- The public AI assistant is no longer shown (`PublicShell.tsx`); its code and settings are kept.
- Google data: a website from 1.000 € or 35 € a month; a system and a platform without a price. The sitemap lists only pages that still exist.
- WhatsApp buttons appear only once a WhatsApp link is saved in Dashboard → Content.

## Still open after the build

- The owner adds his WhatsApp link in Dashboard → Content, or the WhatsApp buttons stay hidden.
- The three blog posts still talk about Erfurt and the old prices.
- Dashboard → Services still holds the two packages. Nothing public shows them any more, but the owner may unpublish them (hide, not delete).
- The Content editor still lists the replaced pages, last and named "Old … (not shown)". Removing them from the editor waits for the owner's word; their saved wording stays in the database either way.
- The price lines are plain text in the editor. Google's structured data takes its numbers from `servicePrices` in `src/frontend/content/site.ts`, so a price change in the editor also needs that number changed in code.
- The doctor's platform is not in Dashboard → Projects, so the page shows the three projects that are there. Add it there once the owner may name it.

## Out of scope

- A private price list for the owner's own conversations.
- Showing rent as a real price field instead of a sentence.

## Handoff prompt

> Read `AGENTS.md`, `docs/v2/foundation.md` and this file. The owner has decided the one-page landing and the on-request pricing above. If the Design Lab is not yet approved, do not build production: ask the owner for the approval or the changes. Once approved, implement the production plan in this file exactly, keep the public identity, test and verify as listed, and push only when the owner says so.
