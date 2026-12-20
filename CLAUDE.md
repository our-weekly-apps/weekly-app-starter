# Team rules for Claude

We are a team of 3 friends who build one new app every week.
We are beginners at coding, so please:

- Explain what you changed in plain, simple words after every task.
- Prefer the simplest solution that works. No extra libraries unless really needed.
- If something could break the app or delete work, stop and ask first.

## The app

- This is a simple web app: `index.html`, `style.css` and `app.js`.
- No build step. Opening `index.html` in a browser must always work.
- Keep all code in these files (or small new files next to them) unless we ask otherwise.
- Save data in the browser with `localStorage` unless the weekly plan says otherwise.
- The app must look good on a phone and on a computer.

## The weekly plan

- `WEEK.md` describes this week's app and which teammate owns which part.
- Read `WEEK.md` before starting any task, and stay inside the part the user owns.
  If a task needs changes in someone else's part, say so and keep that change small.

## How we use Git (important — we work as a team)

- Never work directly on the `main` branch.
- At the start of a task, make sure we have the latest `main`, then create a branch
  named after the person and the part, for example `dana/screens`.
- Save work often with commits that have short, clear messages.
- When the part is done: push the branch and open a pull request into `main`,
  with a short description a beginner can understand.
- If there is a merge conflict, explain it simply and help us fix it. Never delete
  a teammate's work to make a conflict go away.
- Never force-push and never rewrite history on `main`.

## Before saying a task is done

- Open the app (or check `index.html` loads without errors in the browser console).
- Make sure the feature in the task actually works.
