# Quality assurance

The browser suite covers all 37 page routes at six viewport widths, link targets, metadata, horizontal overflow, gallery keyboard behaviour, enquiry validation, sample-directory filtering and custom 404 behaviour. It creates twelve screenshots in public/previews. The Lighthouse script records measured scores for the showcase and six homepages. The robots policy deliberately excludes the preview from indexing.

The first GitHub runner completed npm installation, Next.js type generation, TypeScript checking, ESLint and the static production build. The browser tests and Lighthouse report run against that export. Machine result files give individual outcomes.

Separately, a Chrome review of the component layouts checked 37 routes at 375, 390, 768, 1024, 1440 and 1920 pixels. One 7 px horizontal overflow appeared on Corporate Trust at 1920 px. After bounding its full-bleed photograph, a repeat check measured zero overflow. The mobile menu, showcase filter, station search, empty search result, form validation and gallery controls were exercised in the review browser. All fourteen original logo and illustration files matched their registered SHA-256 values.
