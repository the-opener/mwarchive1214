# Modwerk Archive (unofficial)

An account-free copy of the [Modwerk](https://github.com/repeat98/modwerk) mod shop, built as a static site
for GitHub Pages. Modwerk itself, by Jannik Aßfalg (repeat98), went on hiatus on December 14, 2026. This
archive is not run, endorsed or supported by Jannik, Modwerk or Elektron.

It is based on [repeat98/modwerk at `4c707cb`](https://github.com/repeat98/modwerk/tree/4c707cbc9504379d8e8eb8d59cd733c919733ca1).
The original README is kept in [UPSTREAM_README.md](UPSTREAM_README.md).

## What the archive keeps

- The module library for every machine, with module pages, documentation, credits and licences.
- Module sets and the in-browser firmware builder. Builds run entirely in your browser, from your own
  original Elektron OS file, and nothing is sent anywhere: the site's content security policy only allows
  requests to the site itself.

## What it leaves out

- Sign-up, sign-in and accounts, and everything that depended on them: the forum, news, comments, likes,
  ratings, audio-preview uploads, issue reports, notifications, bookmarks synced to an account, creator
  settings, admin pages, maintainer picks, usage counts, diagnostics and the support/tip pages.
- Modwerk's hosted Elektron OS files and prebuilt base images. Those were served only to verified members,
  and Elektron firmware is not licensed for redistribution, so the archive never includes them.
- The Digitakt II beta pages, which were for Modwerk beta testers only.
- The **Midiverb** modules (Octatrack and Digitakt II). They contain the Alesis Midiverb, Midiverb II and
  Midifex programs, which are not covered by an open licence.
- The Cloudflare Worker backend (`server/`, `functions/`, `migrations/`, `worker.ts`) is kept in the source,
  since tests and types use it, but it is never built or deployed.

All of this is switched by `VITE_ARCHIVE=1` (see [src/config/archive.ts](src/config/archive.ts)).

## Licences

- The browser app is GPL-3.0-or-later. This archive's changes are under the same licence.
- The backend and Modwerk's own pipeline files are Elastic License 2.0, as listed in
  [LICENSES/platform.json](LICENSES/platform.json); they are kept here unchanged and are not offered as a service.
- Each module keeps its own licence, given in its folder under `sdk/`.
- Some module screenshots show Elektron's on-screen interface; their media `LICENSE.md` files say so.
- Modwerk's name and logo belong to their owner and are used only to say what this is a copy of.
- No Elektron firmware is included. Elektron, Octatrack, Digitakt, Digitone and Analog Rytm are trademarks
  of Elektron Music Machines MAV AB.

## Build

Node 24 is required.

```sh
npm ci
VITE_ARCHIVE=1 npm run build
node scripts/archive-audit.mjs dist
```

The [Archive workflow](.github/workflows/archive.yml) builds the site, audits it, checks it in Chromium with
no account and no outside requests, and publishes it to GitHub Pages once the repository variable
`DEPLOY_PAGES` is set to `true`.
