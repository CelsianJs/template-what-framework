# Working on this app

A [What Framework](https://whatfw.com) 0.17 app that runs in the browser: Vite and
`what-compiler` build it to static files. What looks like React and works differently. Read
`node_modules/what-framework/skills/what/SKILL.md` before you write components.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | The app with live updates |
| `npm run typecheck` | Type errors, without a build |
| `npm test` | Builds the app, then runs `test/` on the result |
| `npm run build` | Writes `dist/` |

## Rules that are easy to get wrong

- A component runs once. Signals change the page, not a new render.
- Read a signal by calling it: `count()`. Write it with `count(5)` or `count((n) => n + 1)`.
- Items of a list need a stable `key`.
- Write JSX, not `h()` calls.
- `src/pages/` is only a folder. A new file there is not a new address.
- There is no server: no secrets in this code, and data comes from an API you call with `fetch`.
