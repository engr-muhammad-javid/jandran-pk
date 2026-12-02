# Quality assurance

The browser suite covers all 37 page routes at six viewport widths, link targets, metadata, horizontal overflow, gallery keyboard behaviour, enquiry validation, sample-directory filtering and custom 404 behaviour. It creates twelve screenshots in public/previews. The Lighthouse script records measured scores for the showcase and six homepages. The robots policy deliberately excludes the preview from indexing.

The first GitHub runner completed npm installation, Next.js type generation, TypeScript checking, ESLint and the static production build. The browser tests and Lighthouse report run against that export. Machine result files give individual outcomes.

Separately, a Chrome review of the component layouts checked 37 routes at 375, 390, 768, 1024, 1440 and 1920 pixels. One 7 px horizontal overflow appeared on Corporate Trust at 1920 px. After bounding its full-bleed photograph, a repeat check measured zero overflow. The mobile menu, showcase filter, station search, empty search result, form validation and gallery controls were exercised in the review browser. All fourteen original logo and illustration files matched their registered SHA-256 values.

## Final production run

Run 46696116761 completed successfully. The production build, TypeScript check and lint passed. All 264 browser checks passed with zero recorded browser console errors. Twelve actual production screenshots and the static-site ZIP were committed. Mobile Lighthouse scores follow, measured against the locally served export on the GitHub runner. Hosting latency and reviewer access remain unmeasured.

| Route | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| / | 87 | 100 | 100 | 66 |
| /concept-01/ | 95 | 100 | 100 | 66 |
| /concept-02/ | 99 | 100 | 100 | 66 |
| /concept-03/ | 99 | 100 | 100 | 66 |
| /concept-04/ | 99 | 100 | 100 | 66 |
| /concept-05/ | 97 | 100 | 100 | 66 |
| /concept-06/ | 98 | 100 | 100 | 66 |

All concept homepages met the performance target of 90. The showcase scored 87. See LIGHTHOUSE_RESULTS.json for its individual audits. SEO includes the deliberate no-index setting.
