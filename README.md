# Pliego

<!-- project-family:start -->
> **Project family:** [Web & Creative Apps](https://github.com/alvarovillalbaa#web-and-creative-apps) · **Area:** Design
<!-- project-family:end -->

**Try a print on your wall before you choose a size.**

[![Pliego studio showing a Sol de tarde print in the Arcilla palette and physical size controls](docs/launch/preview.png)](docs/launch/index.html)

[Interactive demo](docs/launch/index.html) · [Watch the 30-second walkthrough](docs/launch/demo.mp4) · [Five walkthroughs](docs/launch/use-cases.md) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

**Try it offline.** Download the demo with GitHub’s **Download raw file** button and open the HTML file in a browser. No sign-in, API key or network connection is needed. Choose one of three compositions, change the palette and compare five sizes against the same wall. Export the print alone as SVG. This portable study embeds the project’s own renderer. [Open the Spanish studio](https://pliego-zeta.vercel.app) for editable project files, saved versions and more formats.

**Run the full studio in one command** from a checkout with Node 22+. Open `http://127.0.0.1:4173`. There are no dependencies to install.

```sh
npm start
```

---

Last updated: 2026-12-21

A Spanish-first studio for prints and framed wall art. Create original artwork,
adjust the palette, size, margins and frame, and preview it to scale on your wall.
Download an SVG at physical size, a 2400px-high PNG preview, a room SVG or an
editable JSON project. Save immutable local versions without an account.

The editor reads version 1 projects and opens the artwork, wall and frame.
New exports use version 2. Saving a new version keeps previous records intact.
Older builds cannot read the new library format. Export projects before moving
between builds.

[Hosted studio](https://pliego-zeta.vercel.app) ·
[November screenshots and checks, before the scope change](docs/results/2026/11-14/studio.md)

Runtime: ten static files, native ES modules, HTML/CSS/SVG and browser APIs.
No dependencies, tracking, account, AI provider or database. System fonts and
original procedural graphics; no borrowed photography or fabricated products.

## Run

Node22+; no install required. `npm start` serves only the explicit public files
on127.0.0.1:4173. `npm run build` copies that same allowlist to dist for Vercel.

```sh
npm run check
npm test
git diff --check
```

Keep20 saved versions at most. Saves append rather than overwrite, and use Web
Locks to serialize cooperating tabs. Malformed libraries stay intact and have a
raw recovery download; unsupported/invalid/oversized JSON imports leave the
draft untouched. Import/open asks before replacing a changed unsaved draft.
Storage events refresh the library without replacing the current draft.

Local versions are not cloud backups. Clearing site data removes them; export
JSON to keep a copy. Private mode/storage quota/unsupported Web Locks may prevent
saving; exports and the working draft remain available. PNG is a preview, not a
300dpi print claim. Room geometry is proportional.
No physical commerce/manufacturing or generative-AI acceptance is implied.

See the [owner brief and contract](docs/specs/studio.md) and the
[focused qualification scope](docs/plans/2026/11-14/studio-checks.md).
MIT licensed. [Qualification and delivery](docs/results/2026/11-14/studio.md)
records24 local core passes, four first-run hosted journeys and one changed
recovery completion. All40 public HTTP bodies, eight downloads and16 original
outer streams verify. The original and updated recovery screenshots remain
separate. Physical print/color, devices and commerce remain open.
