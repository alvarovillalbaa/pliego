# Pliego

Last updated: 2026-12-21

- Owner scope: prints and framed wall art only. This supersedes the earlier
  lighting plan. Preserve version 1 records and validate legacy imports.
  Keep new exports, controls and preview focused on art, frame and wall.
- Read README.md and docs/specs/studio.md. Browser-native modules, semantic HTML,
  CSS and Node built-ins; no runtime package or build/install requirement.
- Original procedural artwork only. No borrowed artist names/images, invented
  merchandise, orders/payments, generative-model or physical-product claims.
- Exports are literal SVG at selected physical dimensions and a 2400px-long-edge
  PNG preview. Room geometry is proportional.
- Validate every persisted/imported field. Never render user strings as markup.
  Existing malformed storage must stay intact; offer raw recovery. Append-only
  saved versions use Web Locks; never overwrite a user draft on storage events.
- Tests live in tests/unit and tests/e2e, authored Tier2 data only. Standing
  approval covers focused unit/browser/download checks and one free public
  Chromium CI job capped20min. No account, model, database or paid plan changes.
- Storage Guard forbids local heavy work below reserve. No local browser,
  dependencies or build. Retain failed receipts and own/verify CI teardown.
- scripts/public-files.mjs is the published allowlist. Do not expose docs/tests.
  Vercel serves a static output. Verify exact team/project/source and delivery.
- Keep results in docs/results/YYYY/MM-DD; use apply_patch for edits, targeted
  syntax/core checks and git diff --check. Retire temporary CI after acceptance.

The [14November qualification](docs/results/2026/11-14/studio.md) closes24 core
identities and four hosted journeys across original sources. The initial four
passed; after a native-error wording improvement only B04 reran with a stronger
assertion. No routine replay, broad CI or source-only physical-product claim.
Temporary control was disabled before removal and its exact two QA refs retired.
