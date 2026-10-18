# Cutis Production Planner

Desktop app for planning cosmetics production at Cutis: catalog of raw materials, packaging
components, products and suppliers; stock import (MP Firma files, the warehouse sheet, BSX);
shortage reports grouped by supplier, RFQ emails, orders with workflow tasks, cost and
max-producible calculators. Electron 44 + React 18 + TypeScript, data in Supabase.

## Requirements

- Node.js 22.12 or newer (CI uses Node 24, the version Electron 44 ships).
- macOS 13+ or 64-bit Windows to run the app.
- A Supabase account in the project (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md)).

## Development

```bash
npm ci
npm run dev
```

`npm run dev` compiles the main process, starts the Vite dev server on port 5183 and launches
Electron once it answers. The Electron binary is downloaded on the first launch (Electron 42+
no longer does it in `postinstall`).

Checks — CI runs the first three before every build:

```bash
npm run type-check   # tsc for main and renderer
npm run lint         # ESLint 9 (eslint.config.mjs)
npm test             # Vitest, tests/ — parsers, matching, packing maths on test_data/
npm run build        # main (tsc) + renderer (Vite)
```

Layout: `src/main` (Electron main process: Supabase access in `database.ts`, IPC handlers in
`ipc/index.ts`, importers and calculators in `services/`), `src/main/preload.ts` (the
`window.electronAPI` bridge), `src/renderer` (React UI), `src/shared` (types and helpers used
by both). IPC calls reject with the main process's error message on failure; a resolved
`{ ok: false }` only means the user cancelled a file dialog.

### Dependencies and the lockfile

Install or update packages with peer dependencies enabled, otherwise
`electron-builder-squirrel-windows` drops out of `package-lock.json` and `npm ci` fails in CI:

```bash
npx -y npm@11 install <pkg> --legacy-peer-deps=false
npx -y npm@11 ci --dry-run --legacy-peer-deps=false   # check before committing the lock
```

### Local configuration (gitignored, never packaged)

- `config/ai-config.yml` — your own Anthropic key, copied from
  `config/ai-config.template.yml`. Without it the app reads the key at runtime from the
  Supabase `app_config` table (row `anthropic_api_key`, readable only by signed-in users), so no
  key ships inside the public installers.
- `config/backup-config.yml` — GitHub token for the off-site copy of the daily backup, copied
  from `config/backup-config.example.yml`. The target repo must be private.

## Building installers locally

```bash
npm run package:mac   # release/Cutis-Production-Planner-<version>-arm64.dmg (+ .zip)
npm run package:win   # release/Cutis-Production-Planner-Setup-<version>.exe (x64)
```

Both scripts clean `dist/` and `release/` first.

## First launch on macOS

The app is ad-hoc signed (no Apple Developer ID), so Gatekeeper blocks the first launch:

1. Drag `Cutis Production Planner.app` from the DMG into `/Applications`.
2. Double-click `Zainstaluj.command` from the same DMG (if macOS blocks it: right-click → Open).
   It runs `xattr -cr` on the installed app.
3. Launch the app normally.

## Releases

Bump `version` in `package.json`, tag the commit `v<version>` and push the tag. GitHub Actions
type-checks, lints, tests and builds macOS and Windows in parallel; the release is created only
when both builds succeed, with the installers, `latest-mac.yml` and `latest.yml`. Installed apps
check for the new version on start (Windows installs it in the app; macOS opens the DMG
download). A push without a tag builds nothing.
