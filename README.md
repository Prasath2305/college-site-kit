# College site kit

Give Claude Code the address of a college's present website. It reads the site, designs a new one to the standard of our RD College and Loyola sites, builds it, tests it and publishes it on Vercel through GitHub.

```
/college-site:revamp https://their-college.example
```

## Set up once

1. Install [Node.js LTS](https://nodejs.org), [Git](https://git-scm.com), [GitHub CLI](https://cli.github.com), Google Chrome and [Claude Code](https://code.claude.com/docs).
2. In a terminal:

   ```
   npm install -g vercel
   git config --global user.name "Your Name"
   git config --global user.email "the email on your GitHub account"
   gh auth login
   vercel login
   ```

   For Vercel, choose **Continue with GitHub** and use the same GitHub account. On the free plan Vercel only publishes private repositories whose commits come from the owner of the Vercel account.
3. Let Vercel see your repositories: on [vercel.com](https://vercel.com), Add New, Project, then install the Vercel app for GitHub and give it access to all repositories. Without this, the first publish works but later pushes do not publish by themselves.
4. Add the kit. Its GitHub repository is private, so first accept the invitation sent to your GitHub account, then run:

   ```
   claude plugin marketplace add Prasath2305/college-site-kit
   claude plugin install college-site@college-site-kit
   ```

   If you were given the folder, use its path in the first command instead: `claude plugin marketplace add ./college-site-kit`

## Every new college

1. Make an empty folder and open a terminal in it.
2. Start Claude Code on Opus: `claude --model opus`
3. Paste a prompt from [PROMPTS.md](PROMPTS.md).
4. Let it finish. It asks for permission to run some commands. If you trust the work, switching to auto mode with Shift+Tab lets it go on without you.

At the end you have a public link, a private GitHub repository, a list of points to check with the college and a WhatsApp message to send.

**Always look yourself before sending the link.** Open it on your own phone. Check the names, the fees and the photos. Read `docs/facts.md`, part "Check with the college". Claude can miss things: two of the pictures on our own RD site turned out to be the architect's computer drawings.

## What it will not do

It does not invent facts, use another college's photos, pass for the official site, contact the college, or make the site visible to search engines before the college has agreed. These rules are in the `CLAUDE.md` that comes with every project.

## If something goes wrong

| What you see | What to do |
|---|---|
| `/college-site:revamp` is unknown | `claude plugin list`. If it is not there, repeat step 4 of the set-up, then restart Claude Code |
| It says it is not on Opus | Type `/model opus`, then send the prompt again |
| A login is missing | Run the command it shows, in your own terminal, then say "go on" |
| It stopped half-way | Open Claude Code in the project folder and say "continue the revamp" with the skill's name. The plans in `docs/` tell it where it was |
| The link asks for a Vercel login | You have the long address with random letters. Use the short one, `https://NAME.vercel.app` |
| A push does not publish | Step 3 of the set-up, then `vercel git connect` in the project folder |
| The old site cannot be read | Save its photos and text into the folder and say so in the prompt |

## Before charging a client

Read Vercel's current terms before using the free plan for paid work. The safe course is to move a client's site to a paid plan and put the hosting cost in your quote.

## What is in here

| Path | What it is |
|---|---|
| `skills/revamp/SKILL.md` | The eight stages Claude follows |
| `skills/revamp/references/` | Guides for facts and wording, photos, design, building, publishing and handing over |
| `skills/revamp/assets/starter/` | The Next.js project every site starts from, with its rules (`CLAUDE.md`) and test tools |
| `skills/revamp/examples/rd-college/` | Finished files and pictures of the RD site, the standard to match |
| `PROMPTS.md` | Prompts to copy |

To improve the kit, change these files, raise `version` in `.claude-plugin/plugin.json` and push. Teammates then run `claude plugin marketplace update college-site-kit` and `claude plugin update college-site@college-site-kit`.
