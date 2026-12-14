# Editorial design system

The portfolio uses a cream page canvas, mocha text and an azure accent. Serif display type gives the pages an editorial hierarchy; Berkeley Mono stays in navigation, indexes and technical metadata. The design covers Inicio, Perfil, Proyectos and Contacto.

## Source of truth

The shared tokens live on `.wrapper` in [`src/app/layout.module.css`](src/app/layout.module.css). Use the existing variables in route modules instead of declaring another palette.

| Role | Tokens | Use |
| --- | --- | --- |
| Canvas and surfaces | `--paper`, `--paper-raised`, `--paper-deep` | Page background, form and image surfaces |
| Reading | `--ink`, `--muted-ink` | Headlines, body, secondary text |
| Accent | `--azure`, `--azure-art` | Links, indexes and focus; the brighter art token is decorative |
| Rules | `--rule`, `--rule-strong` | Section dividers; use the stronger option for control boundaries |
| Display type | `--serif` | Page titles and section headings |
| Text and metadata | `--font-sans`, `--font-mono` | Geist for reading and forms; Berkeley Mono for labels, indexes and technical details |
| Frame | `--editorial-inset` | The shared gutter for the header, content and footer |

The theme switch changes the header, mobile drawer and footer between paper and dark mocha. The content remains on the cream canvas in both modes. Keep the shared theme state in the existing toggle; do not create a route-specific theme.

## Page composition

- **Inicio:** captioned portrait, selected work, numbered services and a contact callout.
- **Perfil:** portrait and biography followed by experience, skills and education separated by rules.
- **Proyectos:** imagery carries the presentation; use restrained frames and maintain each capture's aspect ratio. Keep filters visible and separate from admin controls.
- **Case studies:** `/proyectos/mikui` and `/proyectos/qilqa` pair a product challenge with a selectable gallery and two engineering decisions. Pair Mikui's numbered steps with a full phone frame. Give Qilqa's dashboard and site a full-width browser frame, switching to a phone for the menu. Start with “El desafío”. Selecting a step replaces the introduction with the step title and a brief explanation, timed to the image reveal without shifting the controls. Keep each image uncropped, expandable and paired with its step counter and caption. Use a real screenshot for each choice, with a descriptive label, caption and alt text. Do not present demo data as measured outcomes.
- **Contacto:** direct channels and the message form share a row on desktop and stack on mobile. Keep input focus, sending, error and success easy to distinguish.

Use real screenshots in `public/projects/` for the project imagery. Inicio and Perfil share a separate, optimized transparent WebP; `public/perfil.webp` remains the original.

## English and Spanish

The ES / EN control sits alongside the theme switch on desktop and mobile. It links to the equivalent page, not the home page. The URL determines the language: Spanish retains the original paths and English starts at `/en`. Both root layouts render `SiteLayout` with the matching HTML language. Use `src/lib/i18n.ts` for route pairs and search alternates.

Keep original product screenshots and the admin workflow in Spanish. Add English descriptions for new catalog records by stable ID in `src/features/projects/locale.ts`; records without a translation use their original description. Public copy, image descriptions, gallery steps and contact feedback follow the page language. The résumé and external demos remain the original resources.

## Product imagery and movement

Mikui pairs the app home with a smaller restaurant route map. The original feed cover is replaced visually by the updated home screenshot; new admin covers still take precedence. The rewards pass and food illustrations are decorative.

Qilqa pairs the customer's mobile menu with a laptop. Both Inicio and Proyectos show the restaurant dashboard on the laptop. The demo link opens the website. Both compositions use the supplied captures under `public/projects/Mikui/` and `public/projects/Qilqa/`. Keep each screen readable without a pointer or animation. Editor previews and other projects retain their generic device layouts.

Route changes, newly mounted results, and the mobile drawer use short entrances. Hover feedback is for precise pointers only. Keep movement optional with `prefers-reduced-motion`, and never hide content while waiting for an animation.

## Verification

Review the four routes at desktop and narrow mobile widths. Switch chrome themes, open and close the mobile menu with a keyboard, change a project filter, and verify contact validation and success with a mocked submission. Styling changes must not alter routes, project permissions or form behavior.
