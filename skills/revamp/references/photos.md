# Photos

The photos carry this design. The same layout looks costly with good ones and cheap with poor ones, so spend real time here.

## Where they may come from

1. **The college's own site.** Nearly always enough. Look on event pages and in the gallery, which usually hold better photos than the home page. If its public Instagram shows better ones, tell the user to ask the college for the originals. Do not download from social networks.
2. **Openly licensed photos** for a neutral subject the college has but never photographed, such as a plate of dosa or a floodlit turf. At most two or three. Search Openverse with plain curl, whose results carry the licence:
   `curl -s "https://api.openverse.org/v1/images/?q=masala+dosa&license=cc0,pdm,by&page_size=10"`
   Take the author, licence and page address into `credits` in `site.ts`. Avoid the licences marked NC and ND.
3. **No photo at all.** Two missing subjects in RD's board became large price figures (₹6,000 a semester) and looked better than stock would have.

Never: photos from another college's site or from image search, generated pictures, stock students, anything with a watermark, and stock presented as this campus.

## Not everything on their site is theirs, or real

Open every candidate at full size and ask two questions.

**Is it a photograph?** Colleges often publish the architect's computer pictures of a building or room. Signs: perfectly clean surfaces, the same books or trees repeated, people as faint cut-outs, birds in a flawless sky, no wires, dust or signs of use. Two of these slipped into the RD site, a library hall and a building corner. Never describe one as the real room. Use a real photo, even a plainer one. If there is none, leave the picture out and ask for a photo under "Check with the college".

**Did they take it?** Food, laboratory and "smiling student" pictures are often copied from elsewhere. Signs: a watermark or another site's name, faces or rooms that do not match the rest, a studio look. The RD cafeteria page carried a recipe site's watermark. Do not use these.

## Choosing

Read the numbered sheets, then open the candidates themselves. A thumbnail hides blur.

Good signs: people doing something, absorbed and not looking at the camera; one clear subject; strong light, evening, stage or window light; depth; real equipment; a building with sky and trees.

Leave out: ribbon cuttings, lamp lightings, rows of guests with bouquets, banners full of text, collages, posters, date stamps, screenshots, group photos as a main picture, anything blurred, heavy filters. One dignified group photo with a trophy is fine.

| Use | Needs |
|---|---|
| Hero scene, full-width band | 1600 px or wider (2400 is better), a calm area for the words, subject clear at laptop and phone shape |
| Page head | 1600 px, a different photo on each page |
| Room or section photo | 1000 px, 3:2 or 4:3 |
| Small second photo | 700 px |
| Portrait | 500 px, face in the upper half |

If only one photo is large enough, make a hero with one scene. One superb photo beats four average ones. If nothing is large enough, use a layout that does not need it: a deep colour panel with the headline beside a photo at its natural size.

## Cropping and correcting

`docs/photos.json` records the source, name, reason, crop and correction of each photo, so that anyone can repeat it. The options are explained at the top of `tools/photos.mjs`.

- Name files for what they show: `library-hall`, `trophy`.
- Crop out date stamps, stray arms, ceilings and wasted floor. Straighten by choosing another photo.
- Hazy phone photos usually need `contrast` 1.05 to 1.12 and `saturation` 1.05 to 1.12. Dark ones need `gamma` 1.1 to 1.2. Look at skin after each change: it must stay natural.
- Correct neighbours together so that they look like one shoot.
- Crop and light only. Do not alter people or remove things from a scene.

## Framing on a phone

A wide photo in a tall phone screen shows about a third of its width. This is the most common fault: RD's first version cut through every face. Each hero scene has `focus` for wide screens and `tall` for phones. Set `tall` by looking at a 390 px picture, one scene at a time. The first number moves the view left (0%) and right (100%). If no value works, use another photo.

## Logo and icon

- Take the largest logo on the old site. If it sits on white, make the white transparent only when the edges stay clean. Put the real size in `college.logo`. The header is dark over the photo and white after scrolling, so the logo must work on both. If it does not, place it on a small white shape.
- `src/app/icon.png`: 256 px square with the crest only, no small lettering.

Use `sharp` for both. It is already installed.

## alt text

Say what a person would see: "Two students reading between the library shelves". Not "library image", not the college's name every time. Decorative repeats get `alt=""`.
