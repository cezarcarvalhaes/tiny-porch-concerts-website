# Season Archive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show the newest season on the homepage and all older seasons on `/archive`, using each entry's year from `date`.

**Architecture:** Every season's files live in `content/dates/`. Pages group entries by year at build time in `getStaticProps`. `MonthTabs` is shared by the homepage and the archive, with an `archived` flag for the archive.

**Tech Stack:** Next.js 13 static export, Chakra UI 2, Decap CMS 3.

**Spec:** `docs/superpowers/specs/2026-12-19-season-archive-design.md`

## Global Constraints
- The season year is `new Date(date).getUTCFullYear()`.
- The current season is the newest year that has any entry.
- File names follow `<month>-<year>.yml`.
- No new dependencies. There is no test suite, so verification is `pnpm build` and `pnpm lint` plus checks of the static output.

## Review Focus
- A season whose dates are all in the past should open a month tab, not an empty one. Check this in the built HTML.
- An empty `content/dates/` must still build. The homepage falls back to the current year with no tabs.
- A date-only value like `2024-06-16` (the June 2024 entry) must land in 2024.

---

### Task 1: Content moves and data grouping
**Files:** rename `content/dates/*.yml` to `<month>-<year>.yml`; move `content/_archive/*/*.yml` into `content/dates/`; set `month` in `june-2027.yml` and `july-2027.yml` to the plain month name; modify `src/util/importDateFiles.ts`.
**Produces:** `groupBySeason(dates: EventInfo[]): Season[]`, where `interface Season { year: number; dates: EventInfo[] }`, sorted newest first.

### Task 2: Homepage and archive page
**Files:** modify `src/pages/index.tsx`, `src/sections/calendar/index.tsx`, `src/sections/calendar/components/MonthTabs.tsx`, `src/sections/dictionary.ts`; create `src/pages/archive.tsx` and `src/sections/archive/index.tsx`.
- `Calendar` takes `{ dates, year }`.
- `MonthTabs` takes `{ dates, archived?: boolean }`. When `archived` is set, it uses muted colors and opens the first month. When no upcoming date exists on the homepage, it opens the last month.
- Navigation gets an "Archive" link (`/archive`).

### Task 3: CMS config and docs
**Files:** `public/admin/config.yml` (slug, summary, `view_groups`, `sortable_fields`, required month, hints) and `CLAUDE.md`.

### Verify
Run `pnpm lint` and `pnpm build`. In `out/index.html`, check that only 2027 months appear. In `out/archive/index.html`, check that 2026, 2025 and 2024 appear with their porches.
