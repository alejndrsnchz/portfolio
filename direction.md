# Architecture directions

This project is an interactive digital notebook built with the Next.js App
Router. Keep the existing structure small and make changes within these
conventions rather than introducing a new architecture.

## Application routes

- Keep route entry points and route-specific styles under `app/`.
- `app/layout.tsx` is the shared root layout. Use it for global fonts, metadata,
  shared navigation, footer, and global styles.
- `app/Cover/page.tsx` composes the cover and the notebook sections. Keep
  section content and presentation details in their own components instead of
  growing the route page with all of the notebook material.
- `app/page.tsx` is the root route. Preserve its current redirect to `/Cover`
  unless the desired routing behavior is intentionally changed.

## Components

- Keep reusable UI and notebook content under the root `components/` directory.
- Give each major notebook section its own component and folder, such as
  `BasicStructs`, `AlternativeStructs`, `RepetitiveStructs`, and
  `FunctionsSection`. A section component owns that section's content and
  renders the shared `StudySection` component.
- `StudySection` owns the common semantic structure and presentation for
  notebook sections: section title, topics, subsections, and subsection content.
  Supply section-specific data through props; do not put all section content
  directly in `app/Cover/page.tsx`.
- `StudySection` subsection `content` accepts `ReactNode`, so section components
  can provide paragraphs, ordered or unordered lists, and other semantic JSX.
  Shared content styling belongs in `StudySection.module.css`.
- Keep shared site chrome in its existing components: `Header`, `Footer`, and
  `ThemeToggle`. Keep component-specific styles in colocated CSS modules.

## Section navigation and index

- Use `components/StudySection/sectionLinks.ts` as the shared list for the
  sidebar navigation and table of contents.
- Every link's `id` must exactly match the `id` on its rendered section.
  Update the shared link list whenever adding, removing, or renaming a section.
- Use stable, readable, lowercase kebab-case IDs, for example
  `estructuras-alternativas`.
- Keep the table of contents and sidebar links generated from the shared list
  rather than maintaining duplicate arrays.

## Styling, fonts, and assets

- Put global palette variables, global element defaults, and theme mappings in
  `app/globals.css`.
- Keep page- and component-specific rules in their CSS modules. Reuse the
  existing semantic color variables and font variables (`--font-serif` and
  `--font-mono`) instead of repeating raw colors or font file paths.
- Fonts and their licenses live in `app/fonts/` and are registered once in the
  root layout with `next/font/local`.
- Public images and other static assets live in `public/`; reference them by a
  root-relative URL such as `/images/banner.png`. Use `next/image` for rendered
  images and retain descriptive alternative text.

## Development configuration

- Keep framework configuration in `next.config.ts`.
- `allowedDevOrigins` is for hostnames/IPs used to access the development
  server from another device. Add the current development origin there only
  when needed; it does not replace binding the dev server to the network or
  configuring the operating-system firewall.

## Adding a notebook section

1. Create a component under `components/` for the section's content.
2. Render `StudySection` with a unique section ID, title, topics, and
   subsections. Put JSX lists inside their `<li>` elements.
3. Add the section component to `app/Cover/page.tsx`.
4. Add its matching ID and label to `sectionLinks.ts`.
5. Keep shared markup and styling in `StudySection`; add local styles only
   when the section has a genuinely unique presentation.
