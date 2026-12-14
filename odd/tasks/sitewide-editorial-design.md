# Sitewide editorial design
Branch: `redesign/editorial-home` · Delivery: `ask-on-risk` (local only; no publish) · Runner: Vitest + Chrome.
Forecast: ~1,300 changed lines for the sitewide work, plus the already-approved Home pilot (~1,700 changed lines, mostly legacy CSS deletion); keep review slices by route.

## Specs
- S1. «me gusta como se ve y el diseño, vamos a aplicarlo a toda la pag»

## Tasks
- T1 · S1 · Inline: preserve the accepted Home pilot and extend its design tokens, header and footer to the shared shell · done · `3329087`, `d21d9c5`.
- T2 · S1 · Three disjoint `gentle-ai-worker` routes (Profile, Projects, Contact; independent visual units, each with substantial route styles) · done · `22e5c5e`, `b20d0fa`, `b1bd350`.
- T3 · S1 · Inline: browser walkthrough, full checks, delivery documentation and closeout · done · `664bac8` (design documentation); closeout evidence below.

## Log
- L1. me gusta como se ve y el diseño, vamos a aplicarlo a toda la pag
- L2. Carry forward the already reviewed composition: cream page canvas, mocha ink, azure detail, serif display, sans copy and mono metadata. The theme switch still controls light/mocha chrome. This is a visual extension, not a rewrite of content/data/route behavior. Keep the existing URLs, form, project filters/admin/API and media; no publishing. Home refinement checks before this request: Chrome, 74 Vitest tests, lint and build passed. Native review previously did not recognize the Git worktree.
- L3. Saved the approved Home pilot separately before shell changes (`3329087`); its larger diff removes the previous terminal components/styles from the Home. Shell (`d21d9c5`) reproduced a transparent Profile wrapper in Chrome, then passed all four routes, footer destinations, both theme chrome palettes, and mobile menu Escape/focus. Three focused Vitest files passed (10 tests). Native assessment for the pilot and shell could not bind the worktree; tier and due status are unknown.
- L4. Windows ownership blocked writer admission. The user approved one temporary exact `safe.directory` exception, to remove at close. With it, the accepted pilot and shell assessed medium/`under_budget`, review not due.
- L5. Workers observed RED for the Profile figure/biography, Projects filter selection semantics, and Contact index; focused checks passed. The parent corrected two visual seams: share the Home cutout on Perfil (focused RED then GREEN) and enlarge the vertical app imagery in Proyectos. Final focused Vitest: 3 files, 14 tests. Chrome passed all four routes at 320/390/1440px, Home/Profile photo loading, gallery size and public filter, admin prompt, contact validation and mocked POST error/success (no real email). The initial browser form click raced hydration; the corrected readiness check passed. Each route commit assessed medium/`under_budget`, review not due; no independent verifier required for the visual scope.
- L6. Local slices: accepted Home `3329087`; shell `d21d9c5`; Profile `22e5c5e`; Projects `b20d0fa`; Contact `b1bd350`. 5,288 authored additions/deletions through Contact: larger route diffs replace old terminal styles rather than stacking incompatible overrides. No publication selected or authorized.
- L7. Closure: 16 files / 79 Vitest tests passed, ESLint passed, production build and TypeScript passed. Existing React `act` warnings did not fail tests. Browser evidence is in the bounded Chrome walkthrough, plus the shell theme/drawer test. `664bac8` documents the adopted design and assessed medium/`under_budget` with review not due. Delivered code/docs through `664bac8`: 5,583 authored additions/deletions in six local commits. No named high-risk item and no push or deploy.
