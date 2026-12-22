# Rules for this site

A premium concept website for a college, made to be shown to its management. Static Next.js, published on Vercel. `docs/facts.md`, `docs/design.md` and `docs/photos.json` record what was decided and why. Read them before changing anything, and update them when a decision changes.

@AGENTS.md

## Never

1. **Never invent a fact.** No made-up numbers, rankings, placement rates, recruiters, quotations, testimonials, accreditations, founding years or student names. If the college does not publish it, leave it out. An empty space is better than a wrong figure the chairman will notice.
2. **Never use photos from another college's website**, including other sites we built. Use the college's own photos first, then openly licensed ones, credited in `credits` in `src/data/site.ts`.
3. **Never show generated or stock people or buildings as if they were this college.**
4. **Never retouch people.** Cropping and light correction of brightness, contrast and colour are fine. Changing faces, bodies, clothes or who is in the photo is not.
5. **Never pass for the official site.** While `college.concept` is true, the footer note and the search engine block stay. Do not use the college's own domain or an address that looks official.
6. **Never send anything to the college.** Its phone, WhatsApp and enquiry links are real. Check their addresses, do not submit them.
7. **Never collect data.** No database, analytics, trackers or stored forms. The enquiry form only opens WhatsApp or email.
8. **Never commit** `.env*`, `.vercel`, `research/` or `shots/`.

## Design

- Lead with large, real photographs. The first screen is one full-screen photo, a headline of three to six words, one sentence and two buttons.
- Palette: one deep colour, one accent, one tint, white. All from the college itself. Use the tokens in `globals.css`, never loose hex values in components.
- One typeface family. Hierarchy comes from size, weight and space.
- Generous space: sections use `.block`. Do not tighten it to fit more in.
- No two neighbouring sections share a layout. No grid of identical cards with icons.
- Playful things are welcome as one well-made section below the middle of the home page, never as the first screen.
- Not allowed: gradient text, glowing blobs, glass cards, emoji as icons, scrolling tickers, pop-ups, count-up numbers, small label above every heading, everything fading in on scroll, pill badges.
- Motion explains or responds. Everything works and is visible with reduced motion on.

## Words

- Plain English that a 17-year-old and their parents both understand. Short sentences. Speak to "you".
- Say what is there: "Rows of iMacs where students build apps", not "state-of-the-art infrastructure".
- Headings carry information. "Know the cost before you apply", not "Fee structure".
- No long dashes, no exclamation marks, no three-part slogans.
- Sentence case everywhere. ₹ with Indian grouping: ₹1,20,000. Phone numbers as +91 98765 43210.
- Correct spelling of names and titles as the college writes them. Curly quotes and apostrophes.

## Code

- Next.js in this version differs from what you remember. Read the guide in `node_modules/next/dist/docs/` before using an API you have not already seen in this project.
- TypeScript strict, no `any`. Server components unless there is state. Plain CSS in `globals.css`, a CSS module for the signature feature.
- No new packages without a strong reason. No Tailwind, no component library, no animation library.
- All facts live in `src/data/site.ts`. Pages hold layout and headings.
- `next/image` for every photo, with a true `sizes`. `preload` only for the first photo on the page. `quality` 75 or 88 only.
- Real elements: links go places, buttons do things. One `h1` a page. Every control works by keyboard and shows focus.
- Touch targets at least 44 px high. No text under 14 px. Nothing scrolls sideways at 360 px.

## Before saying it is finished

1. `npm run types`, `npm run lint`, `npm run check` and `npm run build` are clean.
2. `npm run shots` reports no problems, **and you have looked at the pictures** for every page changed, phone and laptop.
3. On the phone first screen, faces are whole and the headline is readable.
4. Every number, name and date on the page is in `docs/facts.md` with a source.
5. After publishing, `npm run live -- <address>` is clean.

Report what you ran and what you did not.

## When the college says yes

1. Settle every point under "Check with the college" in `docs/facts.md`.
2. Set `concept: false` and the final `url` in `src/data/site.ts`. This removes the footer note and the search engine block.
3. Move hosting to a paid Vercel plan in the name that will own it, then connect the domain.
4. Get written permission for the photos and for the students named or shown.
