# Design

Aim for the feeling of a good university prospectus: large photographs, calm type, plenty of room, and one surprise. The person who approves the purchase is a chairman or principal. They must feel respected. Their students must not feel bored.

The first version of RD College opened with a bright board game. It was clever, and it was rejected at once: it looked like a toy. The same game became a favourite when it sat halfway down a quiet, photographic page. Impress first, amuse second.

## What makes the RD site look expensive

Keep these. They are in the starter.

- **A full-screen photo hero**: words low on the left, shading only where the words are, a very slow zoom, named scenes with a thin progress line.
- **Huge headlines**, 50 to 138 px, weight about 560, tight spacing (-0.045em), line height near 0.95. Body text 18 px at 1.55.
- **Big jumps in size.** Few sizes, far apart.
- **Room.** Sections have 80 to 176 px above and below. Side margins 20 to 88 px. Content up to 1560 px wide.
- **Uneven grids**: 6 to 7, 8 to 4, 13 to 7. Overlapping photo pairs. Hardly anything is split in equal thirds.
- **Square-cornered photos** and 6 px corners on buttons. No shadows, no borders around photos.
- **Changing ground**: photo, white, pale, white, tint, full-width photo, ink. The eye rests, then wakes.
- **Few colours.** The accent appears on one button per view, underlines and thin lines.

## What must change for every college

Two pitches may meet in the same district, or on the same phone. Change at least four:

1. **Palette.** From the crest, uniform, building stone, buses, a festival. State the source. Deep green and brass, brick and cream, navy and marigold, maroon and pale blue are all possible, as long as they belong to the college. If the crest colours are harsh, darken the main one until white text on it is easy to read and use the bright one only as accent.
2. **Typeface.** One variable family with character that has the college's script, when possible.
   - Indian families that include Latin: the Anek series (Tamil, Malayalam, Telugu, Kannada, Devanagari, Bangla, Gujarati, Gurmukhi, Odia), Catamaran, Noto Serif Tamil, Noto Serif Malayalam, Yrsa, Rasa, Eczar, Martel.
   - Latin: Bricolage Grotesque, Instrument Sans, Mona Sans, Archivo, Hanken Grotesk, Schibsted Grotesk, Newsreader, Source Serif 4, Literata.
   - A serif suits an old arts college or a religious foundation, a sans a young or technical one. RD uses Anek Tamil, so choose another.
   - Check the weights and axes in `next/font` for the family. The styles use weights such as 560. A family with fixed weights needs them rounded to ones it has. Remove `font-stretch` if it has no `wdth` axis.
3. **First screen.** Same ingredients, another composition. Some that work:
   - words low on the left over a photo (RD)
   - headline across the full width at the bottom, sentence and buttons in a row below it
   - photo on the right two thirds, headline crossing its edge from a deep colour panel
   - tall photo between two narrow ones, headline above
   - a quiet photo of the building at dusk with one line of words in the sky
4. **Order and layout of sections.** Lead with the college's strongest point: placements with real figures, a 60-year history, a hospital, a farm, a sports record.
5. **Signature feature.** Always different.
6. **Shape.** Corners, line weight, how photos overlap. Keep to one decision throughout.

## The signature feature

One interactive thing on the home page that grows out of a fact about this college. RD has a real board game arena, so visitors roll a die and walk a pawn round sixteen real places on campus.

Find it from the five things in `docs/facts.md`:

| The college has | It could become |
|---|---|
| A long history | A slider that moves through its years with the photos and the number of students then |
| A daily rhythm, a hostel | A clock to drag through one day on campus, 6 am to 10 pm, photo and light changing |
| A large green campus | An illustrated map to walk, drawn from its real layout |
| Bus routes | Choose your town, see the bus, the stop and the time |
| Many labs and studios | "What will you make on a Tuesday afternoon?" by course |
| A cultural festival | The programme as a playable line-up |
| Sports results | A scoreboard you can flick through by year |
| A strong library | A shelf whose spines open to departments |

Rules for it:

- It uses only facts and photos you have. If it needs invented data, choose another.
- It is useful as well as pleasant: every step links to a real page.
- It explains itself in one line and works on the first tap.
- It sits below the middle of the home page, on the ink colour or a tint, in the same type and colours as the rest.
- It works with keyboard, touch and reduced motion, on a 360 px phone, and it still shows its content when nothing is touched.
- It is plain React and CSS. If it needs more than about 250 lines of code, make it simpler.

Read `examples/rd-college/Board.tsx`, `Die.tsx` and `Board.module.css` for the level of finish. Do not reuse the board game for another college.

## Sections to compose from

Ready in `globals.css`: `intro` with `pair` and `facts`, `finder`, `rooms-grid`, `proof` (a fact beside a photo on the tint), `story` (photo and text), `cinema` and `cinema top` (full-width photo), `fees`, `steps`, `food` with `menu`, `stage` and `day` (galleries), `founder`, `aims`, `people`, `visit`, `next-page`.

Use six to nine on the home page. Leave out any that has nothing true to say. Design new ones where this college needs them, at least two, in the same spacing and type.

Useful extra pages, only with real content: Placements (companies and figures with their year), Admissions (steps, dates, documents), Departments, Research, Hostel, Sports, Alumni, and Documents for the disclosures and reports that approval bodies require. If the old site has such disclosures, keep a link to them: the management will look for it.

## Phone

Most people will open this from WhatsApp. Design the phone view, do not just let it stack.

- First screen: a whole face or a clear subject, headline of at most three lines, both buttons visible without scrolling at 390 x 844.
- Galleries become large single photos, not tiny pairs.
- Menu: large words on white, the main button at the end.
- Phone numbers can be tapped.

## Motion

- Hero: slow zoom and cross-fade, one rise of the words on load.
- Hover on photo links: scale 1.035 over about a second.
- Open and close: 450 ms, `var(--ease)`.
- Nothing else unless it explains something. No fade-in for every section: it hides content and slows the visitor.

## If it looks ordinary

Usually one of these:

- The photo is too small. Make it reach the edge.
- Everything is the same size. Double the headline and quieten the rest.
- Three cards in a row. Make one large and two small, or use a list.
- Too many colours, or the accent is everywhere.
- Text centred. Align it left and give it a measure of about 34 em.
- Too much on the page. Remove the weakest section.
