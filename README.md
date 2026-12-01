# Jandran Petroleum — Website Design Concepts

Management design review for Jandran Petroleum Services (Pvt) Ltd, Pakistan. The homepage is the comparison portal. Concepts 01–03 are single-page designs and Concepts 04–06 have ten dedicated internal pages each.

Use Node 24 LTS. Run `npm install`, `npm run dev` and open the local URL printed by Next. Run `npm run typecheck`, `npm run lint` and `npm run build` to validate. The production export is in `out/`.

For a prebuilt management copy, see [Review instructions](docs/REVIEW_INSTRUCTIONS.md).

## Project map

* `src/concepts/` holds the concept layouts and scoped styles.
* `src/content/` contains the British English drafts. `src/data/stations.ts` holds sample records.
* `public/brand/` and `public/images/` contain the visual assets.
* `public/previews/` receives the twelve captures from the Playwright suite.
* [Project tracker](docs/PROJECT_TRACKER.md) links the research, approvals and verification status.
* [Deployment guide](docs/DEPLOYMENT_GUIDE.md) covers staging, QA and rollback.

Forms validate synthetic input in memory. Station records and images are illustrative. Publication of operational details requires management approval.
