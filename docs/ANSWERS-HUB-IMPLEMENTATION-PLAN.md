# 7 Little Words Answers Hub — Implementation Plan

**Status:** In progress (Phase 6 complete)  






**Visual system:** Keep existing forest / paper UI (masthead, tiles, sheet cards). Do **not** redesign toward Krillion.  
**Krillion UI:** **Done — out of scope.** No further Krillion-style sections, dark theme, rarity tiers, or dive UX.

---

## 1. Goal

Build a full **answers & archive centre** (not a playable game) that:

- Helps users find **today’s answers**, **past dates**, and **individual clues**
- Keeps visitors on-site via sticky rails / sidebars and deep internal links
- Covers all answer topics with strong UI + SEO
- Follows the content patterns of the **other** reference sites below (not Krillion)

Play stays separate: `/play/7-little-words/`.

---

## 2. Reference sites (follow these)

### A. [7littlewordsanswer.com](https://7littlewordsanswer.com) — **date archive model**

| Pattern | What to take |
| --- | --- |
| Reverse-chronological day list | Home/archive feed of dated answer posts |
| Day title | `7 Little Words Answers for MM/DD/YYYY` |
| Detail answer format | `TILE CHUNKS = FULLWORD` (all 7), answers visible or toggleable |
| Calendar browse | Month calendar linking to published dates |
| Featured word note | Optional short explainer under one answer on the day page |
| Prev / next day | Adjacent date navigation |

**Do not copy:** WordPress chrome, dense SEO tag clouds, comment widgets as primary UX.

### B. [7littlewordsanswers.com](https://7littlewordsanswers.com) — **clue page + stickiness model**

| Pattern | What to take |
| --- | --- |
| Clue detail pages | One URL per clue: solution, letter count, parent puzzle |
| Hierarchy | Pack / set / puzzle # → clue (map to our edition `#` + date + set) |
| Solution presentation | Clear “Possible solution: ANSWER” + N letters |
| Same-puzzle siblings | “Other answers in this puzzle” |
| Prev / next puzzle | Navigate within pack or date series |
| Homepage / sidebar stickiness | Latest dates, packs/categories, latest clues, archive, related help — so users keep browsing |

**Example clue page pattern:**  
`/towers/puzzle-61/spicy-asian-cuisine-7-little-words`  
→ pack → puzzle number → clue slug → boxed answer + letter count + sibling links.

**Do not copy:** Heavy ads, off-topic crossword farms, cluttered layout.

### C. Krillion / Minute Cryptic — **complete**

Already implemented on `/7-little-words-answers-today/` (date rail, reveal board, search, FAQ, countdown, breakdown, etc.). **No further Krillion UI work.**

---

## 3. What already exists (keep / extend)

| Surface | Path | Notes |
| --- | --- | --- |
| Answers Today hub | `/7-little-words-answers-today/` | Hub UI complete (Krillion-inspired). Extend with archive-style + clue-style patterns only. |
| Day answer sheets | `/answers/[slug]` | Strengthen toward date-detail format from site A. |
| Archive index | `/answers` | Strengthen calendar + reverse-chronological list (site A). |
| Clue pages | `/clues/[slug]` | Align with site B clue-detail pattern. |
| Clue Finder | `/clue-finder` | Keep; deepen links into clues / dates. |
| Categories | `/categories`, `/categories/[slug]` | Use as “pack-like” discovery rails. |
| Blog / play | `/blog/*` (legacy `/guides/*` redirects), `/play/7-little-words` | Related / stickiness links only. |
| Data | `data/answers.json`, `data/clues.json` | `puzzleNumber`, `setIndex`, verified-only publishing. |

**Rules that stay:**

- Verified / clearly labeled editorial data only — **never invent answers**
- Forest/paper style — no Krillion restyle
- Do not remove existing hub sections; **add** archive + clue patterns on top

---

## 4. Information architecture

```
/7-little-words-answers-today/          ← Today hub (done; light A/B additions)
/answers/                               ← Archive index (site A)
/answers/[date-slug]/                  ← Day detail (site A)
/7-little-words-answers-today/[date]/   ← Optional later alias → day detail (only when content unique)
/clues/[slug]/                          ← Clue answer page (site B)
/categories/[slug]/                     ← Topic / pack-like browse
/clue-finder/                           ← Search hub
/play/7-little-words/                   ← Play (separate intent)
```

Optional later (only with real content):

- `/7-little-words-answers/` → redirect or alias to `/answers`
- Pack-style routes if we introduce named puzzle packs (map categories or editions)

Daily keys: **`date` + edition `#` (+ `setIndex` when multiple puzzles share a day).**

---

## 5. Phased implementation

### Phase 0 — Freeze Krillion UI

- [x] Today hub Krillion-style sections considered complete
- [ ] No new Krillion-only features (rarity, dark theme, dive scoring, etc.)
- [ ] Document: further work follows sites A + B only

### Phase 1 — Archive index (`/answers`) like site A ✅

**Check URL:** `/answers`

**UI (forest style)**

- [x] Reverse-chronological list: “Answers for MM/DD/YYYY · Edition #N”
- [x] Teaser of first few tile = answer lines (from verified data)
- [x] Month calendar + date lookup for published dates
- [x] Sticky rail: Today, Yesterday, Recent dates, Clue Finder, Categories, Play, Guides

**SEO**

- [x] Unique title/description for archive
- [x] Indexable date links; calendar only highlights published days
- [x] Internal links to today hub + clue finder

### Phase 2 — Day detail pages (`/answers/[slug]`) like site A ✅

**Check URL:** `/answers/december-13-2026` (or any date slug from the archive)

**UI**

- [x] H1: `7 Little Words Answers for MM/DD/YYYY` (+ edition `#` in kicker)
- [x] Full 7 answers in **`TILE GROUPS = ANSWER`** open list
- [x] Spoiler-safe reveal board kept as secondary section
- [x] Featured-word block (last clue explanation)
- [x] Prev / next date + archive + today hub links
- [x] Each answer links to its clue page; sticky rail on day pages

**SEO**

- [x] Unique meta per date (`Answers for MM/DD/YYYY`)
- [x] Breadcrumbs: Archive → Month → Date
- FAQ snippet optional per day later

### Phase 3 — Clue answer pages (`/clues/[slug]`) like site B ✅

**Check URL:** `/clues/untruthful` (or any clue from a day page)

**UI**

- [x] H1: `7 Little Words {clue} Answer`
- [x] Intro: letter count + parent date/edition links
- [x] Dashed solution box: “Possible solution: ANSWER” + tile groups
- [x] “Other answers in this puzzle” sibling list
- [x] Prev/next clue in set; links to day page, category, related clues
- [x] Sticky rail on clue pages

**SEO**

- [x] Title: `{clue} 7 Little Words Answer`
- [x] Unique description with letter count
- [x] WebPage JSON-LD kept

### Phase 4 — Stickiness rails (site B homepage idea) ✅

**Check URLs:** `/` · `/7-little-words-answers-today` · `/clue-finder` · `/answers` · `/clues/untruthful`

Reusable **`AnswersStickyRail`** (+ `getAnswersRailData()`) on:

- [x] Home (beside today’s answers preview)
- [x] `/7-little-words-answers-today`
- [x] `/answers` and `/answers/[slug]`
- [x] `/clues/[slug]`
- [x] `/clue-finder`

**Blocks:** Today / Yesterday / Archive · Recent dates · Latest clues · Categories · Clue Finder · Word Helper · Play · Guides

### Phase 5 — Today hub: selective A/B additions only ✅

**Check URL:** `/7-little-words-answers-today`

Keep current Krillion-complete hub. **Added only:**

- [x] Stronger “Answers for MM/DD/YYYY” H2 + full day page link
- [x] Open **tiles = answer** list beside existing reveal board
- [x] Archive-style recent dates list + link to `/answers` calendar
- [x] Jump list → clue detail pages (`/clues/[slug]`)
- [x] Sticky rail (Phase 4)

**Do not** rebuild hub as Krillion again.

### Phase 6 — Deep interlinking + SEO pass ✅

**Check URLs:** `/sitemap.xml` · today hub · `/answers` · day page · clue page · `/clue-finder`

Cross-link graph:

```
Today hub ↔ Day page ↔ Clue page ↔ Category ↔ Clue Finder
                ↕
            Archive index ↔ Month views
                ↕
         Blog ↔ Play
```

Checklist:

- [x] Consistent breadcrumbs (Today → Archive → Month → Day → Clue when linked)
- [x] Unique titles/metas on archive, day, clue, today, clue-finder
- [x] Sitemap includes archive dates + indexable clues (priorities tuned)
- [x] Day pages ItemList → 7 clue URLs; clue pages → day + siblings
- [x] Editorial transparency kept on hub/day pages
- [x] WebPage + FAQ schema; `AnswersInterlinkStrip` on answers surfaces

### Phase 7 — Data & publishing workflow (mostly already wired)

- [x] Publish new day → next `puzzleNumber` / `setIndex` (puzzle-builder API)
- [x] `lastVerifiedAt` used for Updated label + sitemap lastmod when set
- [x] Puzzle builder writes clues + answers together
- [ ] Ongoing: never invent live “today” answers — editorial process only

### Phase 8 — Category pack pages ✅

**Check URLs:** `/categories` · `/categories/vocabulary` (or any populated slug)

- [x] Index: topic cards + sticky rail + interlink strip
- [x] Detail: open tiles = answer list + reveal cards + other packs
- [x] Sticky rail + Clue Finder deep-link (`?category=`)
- [x] WebPage + ItemList JSON-LD; stronger titles

### Phase 9 — Guides → Blog ✅

**Check URLs:** `/blog` · `/blog/how-to-play-7-little-words` · `/guides` (redirect)

- [x] `/blog` index + `/blog/[slug]` posts (forest/paper + sticky rail)
- [x] Permanent redirects `/guides` → `/blog`
- [x] Nav, footer, sitemap, hub links updated to Blog
- [x] Article JSON-LD on posts

---

## 6. UI principles (non-negotiable)

1. **Forest / paper design system** — existing mastheads, borders, greens, editorial type  
2. **Answers site, not game board** — distinct from `/play/7-little-words`  
3. **Mobile-first**, readable clue text, clear CTAs  
4. **Stickiness without spam** — useful rails, not tag clouds  
5. **Spoiler policy** — day pages may show open `tiles = answer` (site A); clue pages show solution clearly (site B); today hub may keep reveal **and** add open list as optional view  

---

## 7. Out of scope

- Further Krillion / Minute Cryptic UI imitation  
- Invented daily answers or fake verification  
- Cloning competitor ads, tag spam, or off-topic crossword networks  
- Building every optional date child URL before unique content exists  

---

## 8. Suggested build order

| Order | Phase | Outcome |
| --- | --- | --- |
| 1 | Phase 1 | Archive feels like a real answers archive |
| 2 | Phase 2 | Day pages match site A answer format |
| 3 | Phase 3 | Clue pages match site B answer format |
| 4 | Phase 4 | Sticky rails keep sessions on-site |
| 5 | Phase 5 | Today hub gains A/B extras only |
| 6 | Phase 6–7 | SEO graph + publishing hygiene |

---

## 9. Success criteria

- User can go **today → day → clue → sibling → category → archive → today** without dead ends  
- Archive and clue pages match competitor **intent** with better UI  
- Search-friendly titles for “answers today”, “answers for [date]”, and “[clue] 7 little words”  
- Krillion hub remains as-is; new work is archive + clue + stickiness + SEO  

---

## 10. References

- https://7littlewordsanswer.com  
- https://7littlewordsanswer.com/2026/12/16/7-little-words-answers-for-12-16-2026/  
- https://7littlewordsanswers.com/  
- https://7littlewordsanswers.com/towers/puzzle-61/spicy-asian-cuisine-7-little-words  
- Internal: `/7-little-words-answers-today/` (Krillion UI complete)
