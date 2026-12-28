---
name: game-publish
description: Use when putting a finished or demo browser game online - itch.io, GitHub Pages, Netlify, sharing a link, embedding in an iframe - or when the hosted game is blank or its assets return 404 although it works locally.
---

# Publish a web game

Publishing makes the game public and may be hard to take back. **Ask before you
upload**, and say where it will appear.

## Before uploading

- `npm run build` passes and the built folder was playtested (`npm run preview`).
- Asset paths are relative. With Vite, set `base: './'` in `vite.config.js`.
- File names match the code exactly, including upper and lower case.
- `index.html` is at the top of the uploaded folder.
- No keys, tokens or source maps you do not want public.
- Every third-party asset is licensed for this use and credited where required.

## Targets

**itch.io** (needs the `butler` CLI and a one-time `butler login`):

```bash
butler push dist your-user/your-game:html5
```

On the project page set the kind to HTML and tick "This file will be played in
the browser", then set the embed size to the game's size.

**GitHub Pages**: in the repository's Pages settings choose "GitHub Actions" as
the source, and use a workflow that builds and publishes `dist/` with
`actions/upload-pages-artifact` and `actions/deploy-pages`.

**Netlify**:

```bash
npx netlify-cli deploy --dir dist --prod
```

## After uploading

Open the public link in a private window, on desktop and a phone. Play one round.

| Hosted symptom | Cause |
|---|---|
| Blank page, 404s | absolute paths (`/assets/...`) |
| One file missing | filename case differs |
| No sound | audio not started from a user input |
| Keys scroll the page | in the iframe, call `preventDefault()` for arrows and space |
| Saves disappear | the host's iframe blocks or partitions storage |
