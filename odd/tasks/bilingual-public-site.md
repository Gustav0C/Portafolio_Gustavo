# Bilingual public portfolio
Branch: redesign/editorial-home · Local only · Baseline 9530d53

## Specs
S1. «perfecto sigamos con lo que me dijiste para mejorar en la app, creo que habia algo de EN/ES , hoy en dia tenerlo en español e ingles es lo mejor»
S2. «Todo el portafolio (recomendado)» — «Las seis páginas públicas, incluidos los casos de estudio, el catálogo, el formulario, la navegación y los metadatos. Mantengo las capturas originales y el panel de administración en español.»
S3. «Guardalos en commits locales separados (recomendado)» — «Dejo una base recuperable en la rama de rediseño y después separo los cambios bilingües. No hago push ni publico nada.»

## Tasks
T1 S1–S3 · Static locale roots, routes, switch, navigation, metadata and sitemap · inline · done · 9245b4d
T2 S1–S2 · Home and profile · inline · done · f5d38b8
T3 S1–S2 · Public catalog and featured projects · inline · done · 7e934b2
T4 S1–S2 · Case studies · inline · done · 9c9658e
T5 S1–S2 · Contact · inline · in progress · commit pending
T6 S1–S3 · Integrated build, tests and browser verification · inline · pending · commit pending

## Log
L1. perfecto sigamos con lo que me dijiste para mejorar en la app, creo que habia algo de EN/ES , hoy en dia tenerlo en español e ingles es lo mejor
L2. Todo el portafolio (recomendado)
L3. Guardalos en commits locales separados (recomendado)
L4. Prior approved navigation and motion 6eeca7a, galleries and product captures 290e2c5, links and showcases 9530d53. The gallery commit exceeded 400 lines (694 including both device components). No remote delivery.
L5. T1 13 focused tests passed. T2–T5 parallel disjoint surfaces, integrations checked together. Native review cannot bind this Git worktree.
L6. Writer admission unavailable due to Git ownership. T2–T5 switched to inline. T2 13 tests passed. View extraction shows 508 insertions and 385 deletions including relocated markup.
L7. T3 catalog 7e934b2 boundary: 18 tests passed, 2216 diff lines mostly the 1056-line listing relocated to a shared view. Review separately with rename detection. Branch 8605 changed lines including prior redesign, choose delivery shape before publishing. Git ownership repaired by user.
L8. T4 slice 9c9658e: 4 case study tests passed, original captures shared.
