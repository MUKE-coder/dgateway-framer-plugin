# DGateway Framer Plugin — Development & Distribution

## Local development

### Prerequisites

- Node 20+ and npm
- A Framer account on a paid plan (free plan can install plugins but
  some plugin APIs are gated — verify against Framer's current docs)
- A DGateway test app + at least one Payment Link / Plan / Product to point
  the components at

### Setup

```bash
cd dgateway-framer-plugin
npm install
npm run dev
```

`npm run dev` boots Vite on `http://localhost:5173`. Keep it running.

### Loading the plugin in Framer

1. Open any Framer project.
2. Top-right menu → **Plugins** → **Add Plugin** → **Open from URL**.
3. Paste `http://localhost:5173` and hit Enter.
4. The plugin panel opens on the right side. Edits to source files hot-reload
   automatically.

> If Framer blocks the URL because of CSP / mixed content, restart Vite over
> HTTPS:
>
> ```bash
> # Add to vite.config.ts: server: { https: true }
> npm run dev
> ```

### Testing checklist before shipping

For each of the 5 components:

- [ ] Open the plugin → pick the component
- [ ] Fill in a real slug / URL / plan ID from your DGateway dashboard
- [ ] Verify the TSX preview renders valid TypeScript (no syntax errors)
- [ ] Verify the HTML preview renders a usable embed
- [ ] Copy each format, paste into Framer (TSX into a new code file, HTML into
      an Embed), publish to a preview, click the button, confirm it lands on
      the DGateway hosted page with the right slug and amount

Edge cases to cover:

- [ ] Empty app slug → component still emits valid code (uses `your-app` placeholder)
- [ ] Unicode in labels (`Pay UGX 5,000 →`) — make sure JSON.stringify escapes correctly
- [ ] First-run flow: clean localStorage → plugin should open Settings automatically

## Building for distribution

```bash
npm run build      # tsc + vite build → dist/
npm run pack       # build + zip dist/ → plugin.zip
```

`plugin.zip` is the file Framer users upload via **Plugins → Add Plugin →
Open from File**.

### What goes in the zip

Framer's plugin loader expects the **built** assets at the root of the zip,
not the source. The `pack` script handles this — it zips the contents of
`dist/`, not the source tree.

If you're zipping manually, the zip's root must contain:

```
plugin.zip
├── framer.json         (copied from project root)
├── index.html          (Vite output)
├── assets/             (JS/CSS bundles)
└── icon.svg
```

> Framer's plugin docs are the source of truth for the manifest schema. If
> they add required fields (`version`, `permissions`, etc.) update
> `framer.json` accordingly before re-packing.

## Releasing

### v1.0.0 release flow (matches the WordPress plugin pattern)

1. Bump the `version` field in `package.json`.
2. Run `npm run pack` — produces `plugin.zip`.
3. Tag the commit:
   ```bash
   git tag v1.0.0
   git push --tags
   ```
4. Create a GitHub release at `https://github.com/MUKE-coder/dgateway-framer-plugin/releases/new`:
   - **Tag**: v1.0.0
   - **Title**: DGateway Framer Plugin v1.0.0
   - **Description**: changelog
   - **Attach**: `plugin.zip` renamed to `dgateway-framer-plugin-v1.0.0.zip`
5. Update the download link in:
   - This repo's README.md
   - `apps/web/app/docs/framer/page.tsx` in the main `dgateway` repo
   - The "Framer Plugin" entry on `/integrations` if/when that page exists

### Submitting to the Framer Plugin Marketplace

Per Framer's docs, you submit by emailing the team a link to your plugin
repo + zip. They review, then list. Track that process separately — it
typically takes 1-3 weeks.

While the marketplace review is pending, the **direct-install zip is the
canonical distribution method**. Make sure the download URL on
`/docs/framer` and in the README stays in sync with the latest GitHub
release.

## Adding a new component

1. Add the config shape to `src/types.ts` (e.g. `CourseCardConfig`) and a new
   `ComponentKey` literal.
2. Create `src/generators/<your-component>.ts` exporting both
   `generate<Name>TSX(settings, config)` and `generate<Name>HTML(settings, config)`.
3. Add an entry to the `COMPONENTS` array in `src/screens/Home.tsx`.
4. Add a form + handler branch in `src/screens/ComponentConfig.tsx`.
5. Bump the plugin version and re-pack.

## Troubleshooting

- **Plugin panel is blank.** Open the browser devtools inside Framer (right-click
  inside the plugin panel → Inspect). Check the console for errors. 9/10 it's
  a missing import or a CSS variable not being read.
- **`framer.showUI is not a function`.** Your `framer-plugin` package is outdated
  or you're running outside Framer. The plugin only works when loaded inside
  Framer; opening `localhost:5173` directly in a browser will not work as expected.
- **Copy button does nothing.** Some Framer plugin sandboxes block the modern
  Clipboard API. The `copyToClipboard` helper falls back to a hidden textarea
  + `execCommand("copy")`. If neither works, manually select the code in the
  preview pane.

## File-by-file reference

See the **Repo layout** section in `README.md`.
