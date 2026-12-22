# Publish

Run the commands one at a time, in the project folder. `<slug>` is the project name, for example `sunrise-college-concept`.

## 1. Commit

```
git init -b main
git add -A
git status --short
```

Read the list. There must be no `.env`, `.vercel`, `research/` or `shots/` in it. Then:

```
git commit -m "Build <college name> website concept"
```

On the free Vercel plan, a private repository is only deployed when the author of the commit is the owner of the Vercel account. Vercel recognises the author by the email. So the email in `git config user.email` must be one on the user's GitHub account. If a deployment is blocked for this reason, set the GitHub private address for this project only, with the numbers and name from `gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"'`, then make a new commit.

## 2. GitHub

```
gh repo create <slug> --private --source . --remote origin --push
```

Private, in the user's own account. Do not create it in an organisation unless asked: the free Vercel plan does not deploy private repositories of organisations. If the name is taken, look at that repository first. It may be an earlier run of this same project. Never force a push.

## 3. Vercel

```
vercel teams ls
vercel project add <slug>
vercel link --yes --project <slug>
vercel deploy --prod --yes
```

If there is more than one team, add `--scope <team>` to the last three. `vercel.json` already sets the framework. Without it, a project made on the command line can publish and then answer 404 on every page.

Find the public address with `vercel inspect <deployment address>`, under Aliases. It is normally `https://<slug>.vercel.app`. The longer address with random letters asks strangers to log in, so never give that one to anybody.

If the real address differs from `college.url` in `src/data/site.ts`, correct it, build, commit and deploy again.

## 4. Connect the two

```
vercel git connect --yes
```

From now on every push to `main` publishes. If this fails, Vercel does not have access to the repository yet. The site is online all the same. Tell the user to open the project on vercel.com, then Settings, Git, and connect the repository there, and that until then `vercel deploy --prod --yes` publishes changes.

## 5. Prove it

```
npm run live -- https://<slug>.vercel.app
```

It visits as a stranger, without a login, and checks the pages, a photo, the 404 page, the WhatsApp preview picture and the concept protection. Clear every `Fix` line.

| Problem | Cause |
|---|---|
| Visitors are sent to vercel.com | Deployment Protection covers production, or this is not the production address. The user can change it in the project's Settings, Deployment Protection |
| Every page is 404 | The framework is not set to Next.js. Check `vercel.json`, deploy again |
| Preview picture points elsewhere | `college.url` is wrong |
| Works on the computer, fails on Vercel | Letter case in a file name. Windows and Mac do not mind, Vercel does |

## Not without being asked

A public repository, a custom domain, changes to other projects, deleting anything, inviting anyone, turning on paid features, sending the link to the college.
