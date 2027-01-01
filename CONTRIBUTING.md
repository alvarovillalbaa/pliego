# Contributing to Pliego

Read [AGENTS.md](AGENTS.md) and the [studio contract](docs/specs/studio.md). Keep the editor focused on original prints, frames and proportional wall previews. Preserve the Spanish-first experience in the full studio.

- **Drawing.** Use original deterministic shapes and palettes. Supply style, variant, size, margin and frame settings for a reproducible comparison. Check physical SVG dimensions and keep frames out of the print file.
- **Portability.** Check version 1 input and version 2 export with synthetic projects. Preserve invalid storage and recovery downloads. Leave unsaved drafts untouched on storage events.
- **Offline guide.** The [portable study](docs/launch/index.html) embeds functions from `core.mjs` and `art.mjs`. Update the snapshot when their behavior changes, then compare the print and room views with the [examples](docs/launch/use-cases.md). Use validated choices only. Keep the study outside the deployment allowlist.

Use Node 22+ for focused source checks. No dependencies are required. Follow the storage and execution limits in `AGENTS.md`, run `git diff --check` and only the relevant syntax and fixture checks. Keep closed qualification evidence intact. Physical print and color quality require their own review.

Submit a focused pull request with the reproduction settings, expected and actual output, checks performed and remaining gaps. Save dated evidence in `docs/results/YYYY/MM-DD/`. Never submit private artwork, storage exports or credentials. See the [MIT license](LICENSE).
