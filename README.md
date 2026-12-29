# My What app

A small web app built with [What Framework](https://whatfw.com): one page, one live counter,
plain CSS. It runs in the browser and has no server.

## Run it

You need Node.js 22 or newer.

```sh
npm install
npm run dev
```

Open the address it prints. The page updates when you save a file.

- `src/pages/index.tsx` is the page. Start here.
- `src/components/Counter.tsx` is the live part: a signal, and the buttons that change it.
- `src/styles.css` holds all the styles.
- `index.html` holds the title and the description.

`npm run typecheck` checks the types. `npm test` builds the app and tests the result.

## Deploy it on Vura

**You made this app with New project on [app.vura.io](https://app.vura.io).** It is connected
to Vura already. A push to `main` goes live, and a push to any other branch gets its own
preview address.

**You copied it yourself.** Deploy from your computer, with a token from
[your settings](https://app.vura.io/settings#tokens):

```sh
npx vura-platform@latest login
npm run build
npx vura-platform@latest deploy --team your-team   # a preview
npx vura-platform@latest deploy --prod             # live
```

The build is a folder of files, `dist/`, so any other static host can serve it too.

## Learn more

- [Learn What](https://whatfw.com/docs/learn/), from the first component on
- [Signals](https://whatfw.com/docs/learn/signals/), the idea behind the counter
- [Vura](https://vura.io), when you want server pages and API routes in the same project
