# Prompts

Copy, change the parts in capitals, paste into Claude Code. Start the first one in an **empty folder**.

## 1. Build a new site

Short version. This is enough:

```
/college-site:revamp https://CURRENT-SITE-LINK
```

In your own words, with the same result, as long as the session is already on Opus:

```
Use this link https://CURRENT-SITE-LINK and revamp the site using the college-site revamp skill.
```

Full version, for the best result. Fill in what you know and delete the lines you don't need:

```
/college-site:revamp https://CURRENT-SITE-LINK

Revamp this college's website completely, from reading the current site to a published link.

About the college
- Who will see this first: THE CHAIRMAN / THE PRINCIPAL / A TRUSTEE
- What they are proudest of: FOR EXAMPLE THE NURSING HOSPITAL, 40 YEARS OF HISTORY, THE CRICKET TEAM
- Other places to read: THEIR INSTAGRAM, A NEWS ARTICLE, THE PROSPECTUS IN THIS FOLDER
- Nearby colleges we have already pitched, so it must look different from: LINKS

What I want
- As premium as https://rd-college-concept.vercel.app and https://loyolacollegekerala.edu.in, with its own colours, typeface, first screen and layout.
- Only real facts and real photos of this college. Leave out anything you cannot confirm, and list what I should check with them.
- One amusing interactive feature that could only belong to this college, below the middle of the home page.
- Excellent on a phone, because they will open it from WhatsApp.

Finish the whole job without stopping for small decisions
- Test every page on phone, tablet, laptop and wide screens, look at the pictures yourself and fix what is weak.
- Create a private GitHub repository with gh, publish on my Vercel account, connect the two, and check the live link works without a login.
- End with the link, the points to check with the college, and the WhatsApp message to send them.
```

To see it on your own computer before it goes online, add: `Do not publish. Stop when it is built and tested, and tell me how to open it.`

## 2. Improve it

Open Claude Code in the project's folder. The rules load by themselves.

**First screen is not strong enough**
```
The first screen does not impress me on the phone. Look at shots/phone-home-first.jpg beside https://rd-college-concept.vercel.app. Try three different first screens with other photos and headlines, show me pictures of all three, and tell me which you would choose and why.
```

**It looks like another site we made**
```
This looks too much like OTHER-LINK. Read references/design.md of the revamp skill, plan at least four real differences in docs/design.md, and carry them out on every page.
```

**One section is weak**
```
On PAGE, the section "HEADING" looks ordinary. Tell me why in two sentences, then redesign it with a different layout and a better photo. Keep the facts the same.
```

**New photos or facts from the college**
```
The college sent new photos in FOLDER and these corrections: LIST. Record them in docs/facts.md and docs/photos.json, use the best photos where they help most, test everything and publish.
```

**A new page**
```
Add a Placements page from this material: PASTE OR FILE. Only figures with a year and a source. Same standard as the other pages. Put it in the menu, test and publish.
```

## 3. Check before sending the link

```
Go through this site as the college's chairman would, on a phone, from the WhatsApp link. Compare every name, number and photo with docs/facts.md. Look for anything wrong, embarrassing, blurred, cut off or untrue. List the problems by importance, fix them, publish, and run the live check.
```

## 4. Prepare the meeting

```
Read docs/handover.md. Write me a one-page plan for a 10-minute meeting with THE CHAIRMAN: what to open first on the phone, which three faults on their present site to mention kindly, likely questions with honest answers, and what I need from them to go live.
```

## 5. After they say yes

```
The college has agreed. Follow "When the college says yes" in CLAUDE.md. First list what must still be confirmed in docs/facts.md. Do not change `concept` to false or touch any domain until I confirm each point.
```
