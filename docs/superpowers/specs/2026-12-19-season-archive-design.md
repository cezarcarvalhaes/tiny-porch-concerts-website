# Season Archive — Design

## Intent
Visitors can browse past Tiny Porch seasons on an `/archive` page. Rolling over to a new season needs no file moves and no developer work: editors add next year's dates in the CMS and the site does the rest.

## Goals
- `/archive`: every past season, newest first, with the full lineup for each date (porches, performers, times, food vendors, map). It looks like the homepage calendar but with calmer colors.
- The homepage calendar shows only the current season.
- Each season's year is read from the entry's `date` field. There is no other bookkeeping.

## Non-goals
- Search or filtering across seasons.
- Per-concert permalinks.
- Locking past seasons from editing.

## Approaches
- **A. One folder for every year (chosen).** All seasons live in `content/dates/` and are grouped by year at build time. One CMS collection, grouped by year in the list. Past seasons stay editable.
- B. Keep `_archive/` as a read-only store and have the site read both folders. Rejected: `content/dates/` would collect every year after 2025 anyway, so archived data would live in two places under two rules.
- C. One CMS collection per year. Rejected: needs a config edit every year, which is the chore this removes.

## Decided
- **Current season = the newest year that has any date.** All older years are archived. Adding a single date for a new year moves the homepage to that year, so adding next year's first date before the current season ends switches it early. Accepted.
- **Files:** move `content/_archive/{2024,2025}/<month>.yml` to `content/dates/<month>-<year>.yml` and remove `content/_archive/`. Rename the 2026 files the same way (`june.yml` → `june-2026.yml`) so names can never clash with a future year.

## Builder's calls (mine, flagged for review)
- **Data:** `importDateFiles` keeps returning a flat `EventInfo[]`. A small helper groups entries by `new Date(date).getUTCFullYear()`. `index.tsx` `getStaticProps` passes the newest year's dates plus that year. `pages/archive.tsx` `getStaticProps` passes the older years, newest first.
- **Headings and nav:** the "{year} Calendar" heading and the "{year} Dates" nav label come from the season year instead of the build date. Both `SECTIONS` (hero nav) and the header nav get an "Archive" link.
- **Archive page:** uses the default `BaseLayout` (header + footer). Outer tabs pick the year and reuse `MonthTabs` for each year's months. The calmer look is a neutral background in place of `brand.lightblue` and a muted date banner in place of `brand.blue`, set through a `MonthTabs` prop. The tipping note is left off.
- **Bug fix along the way:** `MonthTabs` computes `findIndex(...) || 0`, but `findIndex` returns `-1` when every date is in the past, so no tab is selected. That's the normal case for an archived season (and for the homepage after October). Change it to fall back to the last month for the homepage and the first month for the archive.
- **CMS editor experience (`public/admin/config.yml`):** no new field. The year comes from the existing **Date** picker, which is already required (it has no `required: false`), so every entry always has a year.
  - **Month:** make it required. Hint: "Just the month name, e.g. June. The year comes from Date." Change the two existing entries from "June 2027" and "July 2027" to "June" and "July" so tabs don't repeat the year under the "2027 Calendar" heading.
  - **Date:** hint: "The year here decides which season this concert belongs to."
  - **Filenames:** `slug: "{{month}}-{{fields.date | date('YYYY')}}"`, so a new June 2028 entry becomes `june-2028.yml` without editors typing the year anywhere. Decap added filters in slugs in 3.13.0 (decap-cms#4783). `public/admin/index.html` loads `decap-cms@^3.0.0`, which resolves to the newest 3.x. Note `{{year}}` alone would be the *creation* date (December 2026 for a 2027 concert), so it's not used.
  - **List:** `summary: "{{month}} {{fields.date | date('YYYY')}}"`, `view_groups` by year (`field: date`, `pattern: \d{4}`), and `sortable_fields: [date]`, so entries appear as "June 2027" grouped under 2027.
  - Changing an existing entry's date to a different year moves it to that season on the site. Its filename keeps the old year, which is harmless because the site only reads `date`.
- **Docs:** update the "Adding a new concert month" and "Archiving a past year" sections of `CLAUDE.md` to describe the new routine.

## Verify
`pnpm build`. Then check the static output: the homepage shows only 2027, and `/archive` shows 2026, 2025 and 2024 with full lineups. `pnpm lint`. Open `/admin` locally (or on a deploy preview) and confirm the year grouping and the slug for a new test entry; discard the entry afterwards.
