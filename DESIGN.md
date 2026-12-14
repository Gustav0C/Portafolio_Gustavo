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
- **Contacto:** direct channels and the message form share a row on desktop and stack on mobile. Keep input focus, sending, error and success easy to distinguish.

Use real screenshots in `public/projects/` for the project imagery. Inicio and Perfil share a separate, optimized transparent WebP; `public/perfil.webp` remains the original.

## Verification

Review the four routes at desktop and narrow mobile widths. Switch chrome themes, open and close the mobile menu with a keyboard, change a project filter, and verify contact validation and success with a mocked submission. Styling changes must not alter routes, project permissions or form behavior.
