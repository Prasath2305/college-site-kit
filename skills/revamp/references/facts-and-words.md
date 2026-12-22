# Facts and words

## docs/facts.md

Write this file from the harvested pages and your web search. Everything on the new site comes from it.

```markdown
# Facts: <full college name>
Read on <date> from <address>.

## Identity
- Legal name: ...  [pages/home.md]
- Affiliated to: ...  [pages/about.md, confirmed on the university's list: <address>]
- Founded, by whom: ...

## Contact
- Phone, WhatsApp, email, address, PIN, Instagram and so on, each with its source

## Courses
| Degree | Subject | Level | Source |

## Fees                      (or: not published)
## Rooms and equipment       (what is there, how many, which photo shows it)
## Events and student life   (names, dates, what happens)
## Achievements              (who, what, when)
## People                    (name exactly as written, role, their published quotation)

## Only this college has
1. ... (five things, the raw material for the design)

## Check with the college
- What is odd, what we used on the site, and why
```

### Settling doubts

| You find | Do this |
|---|---|
| The site and an official listing disagree (PIN, course name, affiliation) | Use the official one. List it under "Check with the college" |
| Two pages of the old site disagree | Use the more recent or more detailed one. List it |
| A figure that looks like a mistake, such as a fee four times lower than its neighbour | Keep the college's figure. List it |
| A claim with no evidence ("No. 1 college in the region", "100% placement") | Leave it out |
| Something with a date that has passed (admissions open 2023) | Leave it out, or use it only as history with its date |
| A 10-digit WhatsApp link with no 91 | Add 91 on the new site. The broken link is a good point for the sales message |
| Fees not published | `fees: null`. The calculator disappears. Do not estimate |
| Student named in a public achievement | Name them only if the college itself published it. List it to be confirmed |
| Staff mobile numbers or personal emails | Leave them out. Use the office contacts |

RD College had all of these: the PIN was wrong on its own site, the postgraduate fee looked like a typing error, and the WhatsApp link lacked 91. Finding such things shows the management you read carefully.

## Words

Write as a well-spoken senior student would describe the place to a cousin. Specific, warm, a little dry. The college is not shouting.

**Find the detail, then stop.** The interest is in the thing itself.

| Typical college site | RD College site |
|---|---|
| State-of-the-art computer laboratory with latest systems | A whole lab of iMacs. You may never want to open your own laptop again. |
| We provide holistic education that empowers students | Computing students write apps on rows of iMacs. Fashion students sew on industrial machines. |
| Fee structure | Know the cost before you apply |
| Hygienic canteen facility is available | You land here hungry. Tea is ₹10 and a masala dosa is ₹30. |
| Inter-departmental technical competition | Build two cars. Race one. Send the other to fight. |
| Contact us | Look for brick, blue glass and a row of palms on Karur Main Road. |

**Headline of the first screen.** Three to six words. A promise this college can keep with what is in the photo behind it. RD: "Learn it by making it", over students lighting a film shoot. Write ten, throw away any that another college could use, keep the plainest of the rest. Never the college name, "Welcome to", or a slogan of three nouns.

**Line below it.** One sentence: college name, kind of college, town, two or three real things. A parent should know where they are.

**Buttons** say what happens: "Browse 21 courses", "Ask about admission", "Call +91 ...". Not "Learn more", "Explore", "Get started".

**Humour** comes from true, odd details (a toy dinosaur park, a red door with a moustache). At most one light line a section, none about fees, results, religion, caste, language, politics or named people.

**Quotations** from the founder and management stay word for word, except to trim. Never write one for them.

**Local language.** If the college uses Tamil, Malayalam, Hindi or another language, a short phrase it already uses, such as its motto, is welcome in the right script. Do not translate new text into it without telling the user to have it read by a native speaker.

**Leave out** words that every college uses: world-class, state-of-the-art, holistic, vibrant, empower, nurture, excellence, journey, future leaders, beyond the classroom, hub, seamless. `npm run check` lists the ones it finds. Leave out long dashes, exclamation marks and "not just X but Y".

**Length.** Section text of 15 to 45 words. Page introduction of one line. If a page needs more, it needs a list or a table.
