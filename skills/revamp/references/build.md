# Build

## What the starter holds

| Path | What it is | Change it? |
|---|---|---|
| `src/data/site.ts` | All facts, with types | Fill completely |
| `src/app/globals.css` | Tokens first, then all styles | New tokens always, sections as designed |
| `src/app/layout.tsx` | Font, metadata, concept protection | Font, `themeColor` |
| `src/app/page.tsx` | Home page with one possible order | Rework to your plan |
| `src/app/{courses,campus,life,about,visit}` | Inner pages | Fill, add, drop |
| `src/components/Hero.tsx` | Scenes with named index | Keep the behaviour, change the composition |
| `src/components/CourseFinder.tsx`, `CourseList.tsx` | Courses by field and by level | Style only |
| `src/components/FeeCalculator.tsx` | Appears when `fees` is set | Style only |
| `src/components/EnquiryForm.tsx` | Opens WhatsApp, or email, with the message written | Style only |
| `src/components/{Header,Footer,PageHead,NextPage}.tsx` | The frame of every page | As designed |
| `tools/` | harvest, photos, check, shots, live | Leave alone |

Everything unfinished says `TODO`, and `npm run check` lists what is left. Remove a section rather than leave it weak.

## Read the finished example

In `examples/rd-college/`: `site.ts` for how facts are written, `home.page.tsx` for a composed home page, `life.page.tsx` for the richest inner page, `campus.page.tsx`, `Board.tsx` for a signature feature. These are the original files, so some names differ from the starter: `gold` is now `accent`, `plum` is `deep`, `lilac` is `tint`, `alumni` is `proof`, `duel` is `story`, `hack` is `steps`, `NextStop` is `NextPage`. Learn from them. Do not copy wording, photos or the game.

## Facts that catch people out

- This is Next.js 16. In `next/image`, `priority` is deprecated: use `preload`, only for the first photo. Only the `quality` values listed in `next.config.ts` are allowed.
- With `fill`, the parent needs `position: relative` and a height. `sizes` must describe the width really shown. On phones a cropped tall photo is wider than the screen, so `130vw` can be right.
- `useSearchParams` needs a `<Suspense>` around the component, or the build fails.
- Reset menu and similar state by comparing with the path, as `Header.tsx` does, not in an effect. The lint rules reject setting state directly in an effect.
- Room ids are used as `#anchors`. `shots` reports an anchor that leads nowhere.
- `themeColor` in `layout.tsx` must equal `--ink`.
- `--shade` is written as three numbers, because the photo shading uses it with different strengths.
- The breakpoint is 900 px. Use the same number in `sizes`.
- Photo text needs shading behind it. Change the direction of the shading when the subject is where the words are, as `.cinema.top` does.
- `college.url` must be the address the site is really published at, or the WhatsApp preview has no picture.

## Working well

- Write files whole with the Write tool. Very long shell commands fail.
- Look early: build and photograph the home page before writing the inner pages. It is cheaper to change direction then.
- When you only need to look at one page: `npm run shots -- campus`.
- `npm run shots` needs a fresh `npm run build`.
- If you start `npm run dev`, stop it when you finish. Stop only what you started.
