# Globe feature explorer

One page that opens every main feature of two open-source live globes, each already set up:

- **God's Eye View** (`gods-eye-view/`), from https://github.com/bilawalsidhu/gods-eye-view
- **WorldView** (`worldview/`), from https://github.com/kevtoe/worldview

## Online

The explorer and WorldView deploy to Vercel on every push to `main` (`vercel.json`). God's Eye View needs a server that keeps running, which Vercel does not offer, so its cards open the copy on your own computer.

## Start

1. Get the code: `git clone https://github.com/Sachinmstackdev/godeyes.git`
2. Install Node 24.14 or a later 24.x, for example `nvm install 24.22.1`.
3. Double-click `start.cmd`. On macOS or Linux, run `node explorer/start.mjs`.
4. The explorer opens at http://localhost:4100. Click **Open** on any feature.

The first start on a new computer installs dependencies, and God's Eye View prepares its files, so allow several minutes. Press Ctrl+C in the window to stop everything.

Everything runs on your own computer and is not reachable from the network. Each teammate runs their own copy.

## Keys

Most features need no key. The explorer marks the ones that do.

- God's Eye View: click **POWER UP** in its bottom-right corner.
- WorldView: copy `worldview/.env.example` to `worldview/.env` and `worldview/server/.env.example` to `worldview/server/.env`, fill them in, then restart.

Never commit or share a `.env` file.

On Vercel, add WorldView's keys under the project's Settings, Environment Variables.

## Changes made to WorldView

God's Eye View is unmodified (commit `28debda`). WorldView (from commit `db607a4`) has three small changes:

- `src/lib/deepLink.ts`, used by `src/App.tsx`: opens a chosen view from the URL, for example `?layers=flights&shader=flir&lat=51.5&lon=-0.12&alt=60000&boot=0`.
- `src/components/globe/GlobeViewer.tsx`: fixes the map staying black when no 3D tiles key is set.
- `server/index.js`: the data server accepts connections from this computer only (set `HOST` to change that), and its image proxy fetches from the known camera hosts only.

## Licences

Both projects are MIT licensed: `gods-eye-view/LICENSE` (Bilawal Sidhu) and `worldview/LICENSE` (Kevin To). Some data bundled with God's Eye View, including the submarine cables and Nepal flood imagery, is for non-commercial use only; see `gods-eye-view/DATA_SOURCES.md`.

## Add or edit a feature

Edit `explorer/features.js` and reload the page.
