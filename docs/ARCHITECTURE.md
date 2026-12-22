# The Open Workshop Architecture

## 1. Project overview

The Open Workshop is Heet Patel's personal engineering portfolio. It is a static-first portfolio application with client-side navigation and build-time pre-rendering.

The architecture favors small, explicit modules, framework conventions, and progressive adoption. It avoids a runtime application backend and should remain deployable to GitHub Pages.

## 2. Implemented technology stack

The following technologies are currently installed and configured:

- React 19.3.1
- React DOM 19.3.1
- React Router 8.5.5 Framework Mode
- `@react-router/dev` 8.5.5
- `@react-router/node` 8.5.5
- Vite 8.4.5
- TypeScript 6.0.3
- Tailwind CSS 4.3.5
- `@tailwindcss/vite` 4.3.5
- Framer Motion 15.0.3
- React Icons 5.7.0
- npm with `package-lock.json`
- ESLint 9.39.5
- `@eslint/js` 9.39.5
- typescript-eslint 8.77.0
- `eslint-plugin-react` 7.37.5
- `eslint-plugin-react-hooks` 7.1.1
- `globals` 17.15.1
- Prettier 3.10.3
- `eslint-config-prettier` 10.2.0

No Tailwind PostCSS configuration or standalone Vite SPA entry point is used. Framer Motion is used for the mobile navigation drawer transition, and React Icons supplies Lucide interface icons. No CMS, database, authentication, or test-runner package is currently installed.

## 3. Planned additions

The following technologies or features may be adopted later. They are not currently implemented:

- Markdown content processing
- GitHub Actions deployment automation

This distinction is intentional. Approved architecture documents the future, while this file also identifies what is implemented now.

Planned tooling is distinguished from application dependencies:

- Vitest, React Testing Library, Playwright, axe-core, Lighthouse tooling, and
  GitHub Actions quality automation are planned tooling additions, not approved
  runtime application dependencies.
- Optional editor extensions and future conditional tooling do not alter the
  runtime dependency policy.

## 4. Static-first architecture

The application uses React Router Framework Mode with:

- Runtime SSR disabled through `ssr: false`
- Browser-history routing
- Build-time HTML generation
- Client-side navigation after hydration
- Static output in `build/client`
- No runtime application backend

Vite and React Router use `/` as the deployment base and router basename. The intended host is a personal GitHub Pages site at the domain root.

## 5. React Router entry points

React Router framework entry points are:

- `src/root.tsx` — document shell, global stylesheet, metadata, scripts, error boundary, and `Outlet`
- `src/routes.ts` — route hierarchy
- `src/routes/` — route module implementations
- `react-router.config.ts` — application directory, basename, SSR mode, and pre-render configuration
- `vite.config.ts` — Vite plugins and `@/` alias

Framework entry points must be preserved. Do not add a standalone `index.html` or `main.tsx`.

## 6. Current route hierarchy

| Route             | Module                          |
| ----------------- | ------------------------------- |
| `/`               | `src/routes/home.tsx`           |
| `/about`          | `src/routes/about.tsx`          |
| `/journey`        | `src/routes/journey.tsx`        |
| `/projects`       | `src/routes/projects.tsx`       |
| `/projects/:slug` | `src/routes/project-detail.tsx` |
| `/skills`         | `src/routes/skills.tsx`         |
| `/credentials`    | `src/routes/credentials.tsx`    |
| `/explore`        | `src/routes/explore.tsx`        |
| `*`               | `src/routes/not-found.tsx`      |

The catch-all route provides client-side not-found rendering. It does not independently control an HTTP response status on a static host.

## 7. Pre-rendering

React Router pre-renders:

- `/`
- `/about`
- `/journey`
- `/projects`
- `/projects/timewise`
- `/projects/transitops`
- `/projects/marketpulse`
- `/skills`
- `/credentials`
- `/explore`

The build emits each route as a directory-index HTML document under `build/client`. A `__spa-fallback.html` document is also generated for framework navigation outside the explicit pre-render set.

Pre-rendered output is validated as static HTML. Browser hydration and deployment behavior are separate verification concerns.

## 8. Project registry

`src/data/projects.ts` is the single source of truth for project routing.

It contains the initial records:

- TimeWise — `timewise`
- TransitOps — `transitops`
- MarketPulse — `marketpulse`

The registry supplies:

- Project directory links
- Project detail slug resolution
- Pre-rendered project paths
- Stable unique project IDs

Do not maintain a second project-slug list. Unknown slugs are resolved safely in the project detail route.

## 9. Static 404 and errors

`public/404.html` is copied to `build/client/404.html` by the build's public-directory mechanism. It provides a static, no-JavaScript dependency home link and contains no internal errors or stack traces.

The route catch-all renders a client-side not-found state. `src/root.tsx` provides an application error boundary for framework and runtime errors.

A static host may serve `404.html` for unknown direct requests, subject to host configuration. GitHub Pages deployment has not been verified.

## 10. Current implemented directory structure

```text
Portfolio/
├── README.md
├── eslint.config.mjs
├── .prettierrc.json
├── .prettierignore
├── public/
│   └── 404.html
├── src/
│   ├── assets/
│   │   └── fonts/
│   │       ├── dm-sans/
│   │       └── jetbrains-mono/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Container.tsx
│   │   │   ├── DesktopNavigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileNavigationDrawer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── NavbarBrand.tsx
│   │   └── shared/
│   │       ├── ResumeAction.tsx
│   │       └── ThemeSelector.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   ├── navigation.ts
│   │   ├── projects.ts
│   │   └── site.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── routes/
│   │   ├── about.tsx
│   │   ├── credentials.tsx
│   │   ├── explore.tsx
│   │   ├── home.tsx
│   │   ├── journey.tsx
│   │   ├── not-found.tsx
│   │   ├── project-detail.tsx
│   │   ├── projects.tsx
│   │   └── skills.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css
│   ├── types/
│   │   ├── navigation.ts
│   │   ├── site.ts
│   │   └── theme.ts
│   ├── utils/
│   │   └── theme.ts
│   ├── root.tsx
│   └── routes.ts
├── docs/
│   └── ARCHITECTURE.md
├── package.json
├── package-lock.json
├── react-router.config.ts
├── vite.config.ts
├── tsconfig.json
└── .gitignore
```

This is the current implementation, not a prediction of every planned future directory.

## 11. Approved target directory structure

The following target structure is approved, but each directory should be created only when meaningful files justify it:

```text
Portfolio/
├── public/
│   ├── documents/
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── illustrations/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   ├── features/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── journey/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── credentials/
│   │   ├── explore/
│   │   └── contact/
│   ├── pages/
│   ├── data/
│   ├── content/
│   │   ├── projects/
│   │   └── experiments/
│   ├── contexts/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── routes/
│   ├── styles/
│   ├── root.tsx
│   └── routes.ts
├── docs/
├── tests/
└── README.md
```

Do not create empty future directories or `.gitkeep` placeholders.

## 12. Progressive initialization

Create a directory when it contains a meaningful module or asset. Prefer minimal additions over speculative architecture.

Feature internals may be subdivided only when their complexity justifies it. Route modules should remain focused on routing and minimal page composition. Independent page components should be extracted only when justified.

## 13. Directory responsibilities

- `public/` — static URLs, downloadable documents, favicon, and static 404 output
- `src/assets/` — imported fonts, images, illustrations, screenshots, and diagrams
- `src/components/ui/` — domain-independent UI primitives
- `src/components/layout/` — shared layout and navigation composition
- `src/components/shared/` — reusable compositions shared across domains
- `src/features/` — domain-specific portfolio functionality
- `src/pages/` — page composition
- `src/data/` — typed structured portfolio records
- `src/content/` — long-form Markdown content
- `src/contexts/` — reusable React contexts
- `src/hooks/` — reusable React hooks
- `src/types/` — shared type definitions
- `src/utils/` — framework-independent utilities
- `src/routes/` — React Router route modules
- `src/styles/` — Tailwind entry and design tokens

## 14. Module dependency boundaries

The general dependency direction is:

Application and routing -> Page composition -> Domain features and layout -> Reusable components -> Shared foundations.

Modules may skip intermediate layers when appropriate.

### Application and routes

- Handle framework routing, parameters, metadata, error boundaries, and application composition.
- May depend on pages, features, reusable components, and shared foundations.
- Must not be imported into lower-level modules.

### Pages

- Compose features and page-level presentation.
- May depend on features, layout, reusable components, and shared foundations.
- Must not depend on route-module implementations.

### Features

- Contain domain-specific functionality.
- May depend on internal modules and shared foundations.
- May depend on reusable UI and shared components.
- Avoid direct cross-feature coupling.
- Cross-feature communication should use an explicit public interface or genuinely shared functionality.

### Layout

- Handle shared layout and navigation composition.
- May depend on reusable components, navigation data, hooks, and contexts.
- Must not depend on route modules or page presentation.

### Shared components

- May depend on UI primitives and shared foundations.
- Must not depend on domain features.

### UI primitives

- Remain domain-independent.
- May depend on generic utilities, types, assets, and generic hooks.
- Must not depend on pages, routes, or features.

### Data and content

- Must not depend on presentation modules or route modules.
- Must be compatible with build-time and client-side environments.
- Pre-render configuration data must not use browser-only APIs.

### Utilities and types

- Utilities prefer pure, framework-independent logic.
- Shared types must not introduce runtime feature dependencies.
- Avoid circular dependencies.

### Hooks and contexts

- May depend on React and shared foundations.
- Must not depend upward on pages or route modules.
- Feature-specific hooks remain in their owning feature.

Lightweight automated boundary enforcement is configured through ESLint
`no-restricted-imports` rules. This is specifier-based lint enforcement, not
comprehensive dependency-graph analysis.

### Enforced initial restrictions

ESLint's built-in `no-restricted-imports` rule enforces initial boundary
categories in `eslint.config.mjs`:

- `src/components/ui/` and `src/components/shared/` cannot import features, pages,
  `src/root.tsx`, or route implementations.
- `src/components/layout/` cannot import pages, `src/root.tsx`, or route
  implementations.
- `src/features/` cannot import pages, `src/root.tsx`, or route implementations.
- `src/pages/` cannot import `src/root.tsx` or route implementations.
- `src/data/` cannot import presentation components, features, pages,
  `src/root.tsx`, or route implementations.
- `src/utils/` cannot import components, domain features, pages,
  `src/root.tsx`, or route implementations.
- `src/hooks/` and `src/contexts/` cannot import pages, `src/root.tsx`, or route
  implementations. Imports from reusable UI and shared foundations remain
  permitted.
- `src/types/` cannot import runtime presentation components, features, pages,
  `src/root.tsx`, or route implementations. The rule is conservative for
  type-only imports because it does not distinguish their runtime meaning.

These restrictions are file-scope conventions, not a complete dependency graph.
Known limitations include relative-import bypasses, indirect dependencies,
dynamic imports, circular dependencies, cross-feature private imports,
relative-import shape variations, and type-only-import distinctions.

Framework APIs are not prohibited globally. No dependency-analysis or
architecture-analysis package is installed.

## 15. Naming conventions

- React components: `PascalCase.tsx`
- Page components: `PascalCase.tsx`
- Route modules: `kebab-case.tsx`
- Custom hooks: camelCase with a `use` prefix
- Context modules: `PascalCase.tsx`
- Utility modules: `camelCase.ts`
- Data modules: `camelCase.ts`
- Shared types: `camelCase.ts`
- Directories: `kebab-case`
- Markdown: `kebab-case.md`
- Asset filenames: `kebab-case`
- URL slugs: `kebab-case`
- Variables and functions: camelCase
- Types and interfaces: PascalCase
- Genuine global constants: `UPPER_SNAKE_CASE`
- CSS custom properties: kebab-case

Framework-required names such as `root.tsx`, `routes.ts`, and configuration filenames remain unchanged.

## 16. Import and export conventions

Use:

- Relative imports for closely related modules in the same feature or directory.
- `@/` for imports crossing architectural boundaries.
- Avoid unnecessarily deep relative imports.
- `import type` for type-only imports.
- React Router's generated type conventions.

Preferred import grouping:

1. External packages and framework APIs
2. Internal alias imports
3. Relative imports
4. Styles and side-effect imports when ordering permits

Do not reorder side-effect imports if that changes behavior.

Export conventions:

- Named exports for reusable components, hooks, utilities, and data.
- Default exports for framework-required route modules and justified exceptions.
- Direct imports are preferred.
- Barrels are allowed only for useful public interfaces.
- Avoid indiscriminate wildcard re-exports and circular barrel dependencies.

## 16.1. ESLint and Prettier tooling

ESLint uses `eslint.config.mjs` with:

- `@eslint/js` recommended JavaScript rules
- typescript-eslint strict type-aware rules for `*.ts`, `*.tsx`, `*.mts`, and
  `*.cts`
- the installed `eslint-plugin-react` `flat.recommended` React and JSX preset,
  followed by the modern `flat["jsx-runtime"]` override
- `eslint-plugin-react-hooks` Rules of Hooks and exhaustive-dependency rules
- Browser globals for application TypeScript and TSX source
- Node globals for JavaScript configuration/build-time files and Node-oriented
  TypeScript configuration files
- `eslint-config-prettier` last in configuration order

The React recommended preset supplies its own plugin and recommended rules,
including duplicate JSX properties, missing JSX keys, and JSX correctness
rules beyond the manually overridden policies. Modern JSX runtime overrides
keep `react/prop-types`, `react/react-in-jsx-scope`, and runtime React import
requirements from becoming mandatory for TypeScript components.

React Compiler-oriented hooks rules are not adopted as mandatory policy.
Rules of Hooks is an error and exhaustive hook dependencies are a warning.

Browser globals are assigned only to `src/**/*.{ts,tsx}`. Node globals are
assigned to JavaScript configuration files and Node-oriented TypeScript
configuration files. Global declarations do not prevent browser API use and
do not establish build-time runtime safety. Build-time compatibility remains
verified by source review, TypeScript checking, production builds, and runtime
verification.

Type-aware TypeScript parsing covers `*.ts`, `*.tsx`, `*.mts`, and `*.cts`
only when the parser project service can resolve them. `.mts` and `.cts` files
must belong to a supported TypeScript project configuration.

Type-aware linting uses typescript-eslint's `projectService` mechanism with
`tsconfigRootDir: import.meta.dirname`. Framework-generated
`.react-router/types` remain available through `tsconfig.json`.
The strictTypeChecked typescript-eslint preset is explicitly approved and
retained. It is not replaced by recommendedTypeChecked.

Error-level policies include unused variables, explicit `any`, floating and
misused promises, unsafe assignment/member access/arguments/calls/returns,
duplicate JSX properties, missing JSX keys, invalid JSX constructs, and
consistent type-only imports. Non-null assertions are warnings.

Prettier uses `.prettierrc.json` with two-space indentation, double quotes,
semicolons, trailing commas, a 100-column print width, and LF line endings.
`.prettierignore` excludes dependencies, build output, framework-generated
output, coverage, distribution output, and `package-lock.json`.

ESLint and Prettier remain independent. `eslint-plugin-prettier`,
`prettier-plugin-tailwindcss`, and React Refresh lint plugins are not installed.

## 17. Asset and content organization

### `src/assets/`

Contains imported fonts, images, illustrations, project screenshots, and
technical diagrams. DM Sans and JetBrains Mono are self-hosted as Latin and
Latin Extended WOFF2 subsets. The files came from the official Google Fonts
webfont distributions (DM Sans revision v17 and JetBrains Mono revision v24);
their upstream source repositories are
[DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans) and
[JetBrains Mono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono).
Each font's `OFL.txt` is preserved beside its files. The four WOFF2 subsets
total 110,760 bytes: DM Sans is 36,932 bytes (Latin) and 18,228 bytes (Latin
Extended), with variable weights 100–1000; JetBrains Mono is 40,404 bytes
(Latin) and 15,196 bytes (Latin Extended), with variable weights 100–800.
Only normal-style subsets are included; other scripts and italic text use
fallback fonts. These font files retain their SIL Open Font License and are
not covered by the repository's MIT software license.

### `public/`

Contains directly accessible static URLs, including documents, resume assets, favicon assets, and `404.html`.

### `src/data/`

Contains typed structured records for profile, navigation, projects, journey, skills, credentials, and experiments. The project registry remains the routing source of truth.

### `src/content/`

Contains long-form Markdown project case studies, experiment documentation, and future technical writing when approved. Stable slugs should associate content with structured records and assets.

Assets and content must respect licensing, attribution, privacy, and permissions. Public assets and client bundles must not contain secrets, private API keys, or sensitive personal information.

Markdown processing infrastructure, real content, and asset downloads are not yet implemented.

## 17.1. Theme, typography, and layout foundation

The light and dark Blueprint Blue palettes are defined as semantic CSS
variables in `src/styles/tokens.css`; component styles should use those tokens
instead of embedding theme colors. The root `data-theme` attribute describes
the resolved appearance, and CSS `color-scheme` follows it. When JavaScript
does not set the attribute, CSS uses the operating-system preference. Tailwind
CSS v4 `dark:` utilities follow the same explicit-theme-first behavior.

The font roles are DM Sans for general interface and reading text, and
JetBrains Mono for technical metadata and code. Typography tokens in
`src/styles/tokens.css` provide Compact, Balanced, and Expressive scales:

- Hero: 32px compact, fluid 32–48px balanced, fluid 40–64px expressive
- Section heading: 24px compact, fluid 24–32px balanced, 40px expressive
- Subheading: 18px compact, fluid 18–22px balanced, 26px expressive
- Body: 14px compact, 16px balanced, 17px expressive
- Metadata: 12px compact, 13px balanced, 14px expressive

Balanced body text is the 16px (`1rem`) default with 1.6 line height. Headings
and reading content should retain semantic HTML hierarchy. The reusable
`Container` applies fluid full-width layout with no global maximum width.
Responsive horizontal gutters are 16px by default, 24px from 40rem, 32px from
64rem, 48px from 80rem, and 64px from 120rem. Long-form reading can use the
separate 72ch `reading-width` utility. Spacing follows the 4px base scale
(4, 8, 12, 16, 24, 32, 48, 64, and 96px); surface and control radii use
separate small, medium, large, sharp, and full tokens.

## 17.2. Shared navbar and navigation

`src/components/layout/Navbar.tsx` is rendered once by `src/root.tsx` inside
the existing `ThemeProvider`; route modules do not render their own navbar.
The responsive three-zone desktop layout changes to a compact navbar below
72rem (1152px). Both layouts use the shared `Container`, preserving the
16/24/32/48/64px responsive gutter scale. Desktop navbar rows are 76px at the
top and 60px after scrolling; compact rows remain 64px.

`src/data/navigation.ts` is the typed source of truth for the seven primary
links. Every link targets its homepage section (`/#home` through `/#explore`)
from any route. The separate Contact action targets `/#contact`. The navbar
also marks dedicated routes active, including individual project routes.
Homepage scrollspy selects sections from viewport position without changing
the URL during manual scrolling; Contact becomes active at the page bottom.
Anchor scroll margins reserve room below the sticky header.

The compact layout keeps branding and the shared theme selector visible and
opens a right-side native modal dialog for navigation actions. The dialog
contains the same primary links and Contact action, plus the unavailable
Resume control. Its body scroll lock restores the previous scroll position
when the drawer closes. Framer Motion provides the restrained panel transition,
which honors reduced-motion preferences. The theme selector reuses the
existing theme context; it does not persist separate state. The Resume control
is intentionally non-navigating until an owner-approved PDF is published.

## 17.3. Public contact metadata

`src/data/site.ts` defines typed public contact destinations for GitHub,
LinkedIn, and professional email, along with the current workshop version
indicator. The shared `Footer` reads these values and renders external profiles
in new tabs with `noopener noreferrer`; the email link uses `mailto:`. It also
derives its directory from the existing primary-navigation records. Future
Collaboration and Contact content should reuse `SITE_METADATA.contact` rather
than duplicating destination strings.

## 17.4. Footer and breadcrumbs

The shared footer uses the Controlled Fluid `Container`, semantic regions, and
the established Blueprint Blue tokens. Its back-to-top control performs an
in-place scroll and moves focus to the existing main-content target without
changing the route. `Breadcrumbs` is shared by known dedicated routes only;
project-detail labels are resolved through the existing project registry, so
unknown routes do not receive fabricated paths.

## 17.5. Homepage Hero and Engineering Nexus

`SITE_METADATA.hero` holds the homepage copy, anchor actions, supporting
metadata, and ordered Engineering Nexus nodes. The Hero keeps its `home`
section anchor while using the shared Controlled Fluid container and semantic
tokens for its responsive layout. `EngineeringNexus` is an isolated interactive
component: buttons support hover/focus previews, click/tap selection, repeated
activation and Escape clearing, and an `aria-live` description region. Its
visual connections are local SVG/CSS only; it makes no navigation or network
request.

## 17.6. Portfolio content records

`src/data/portfolio.ts` centralizes confirmed biography, journey, skills,
credentials and exploration records. `src/data/projects.ts` supplies the shared
project-directory and case-study records. Homepage modules summarize these data
sources while dedicated routes expand them; local filter state is intentionally
kept in the directory routes and does not alter URLs. Records omit unavailable
dates, verification links, repository links, demos and screenshots rather than
inventing them.

## 18. State management

### Implemented

- Native React state (`useState`) owns local, transient interactions.
- `ThemeProvider` in `src/contexts/ThemeContext.tsx` shares the theme preference
  across the application. Its public `useTheme` hook exposes the preference,
  resolved appearance, and setter; using the hook outside the provider throws.
- The preference is one of `light`, `dark`, or `system`. The resolved theme is
  derived separately as `light` or `dark`, so the operating-system appearance
  does not overwrite the user's System preference.
- `localStorage` key `the-open-workshop:theme` persists only a validated
  preference. Storage failures are reported and do not prevent current-session
  switching.
- `matchMedia("(prefers-color-scheme: dark)")` synchronizes System mode with
  operating-system changes. The browser `storage` event synchronizes
  preferences across tabs.
- The document root's `data-theme` attribute represents the resolved theme.
  An early, deterministic document-head script reads the preference and system
  appearance before hydration where possible. Its output is independent of
  rendered route markup; only the intentionally pre-hydrated root attribute
  uses `suppressHydrationWarning`. Static pre-rendering remains enabled. CSS
  tokens and the Tailwind `dark:` variant also provide a no-attribute system
  fallback when JavaScript is unavailable.
- React Router owns route and navigation state. Shareable filters should use
  URL search parameters rather than hidden persistent client state.

### Future guidance

- Keep feature-specific state local to its owning feature.
- Use `useReducer` when a local interaction has sufficiently complex,
  coordinated transitions; do not introduce it preemptively.
- No external state-management library is installed or initially planned.

## 19. Testing and code quality

TypeScript strict checking, framework route generation, ESLint, Prettier, and
production builds are the current automated checks.

Available quality commands:

- `npm run typecheck`
- `npm run lint`
- `npm run lint:fix`
- `npm run format`
- `npm run format:check`
- `npm run build`
- `npm run check`

The consolidated `npm run check` command stops on TypeScript, lint, formatting,
or build failures. Lint warnings remain visible and lint errors fail the command.

Planned testing and quality adoption, not currently installed:

- Vitest and React Testing Library during Phases 5–6
- Playwright and axe-core during Phases 7–8
- Lighthouse and performance tooling during Phase 9
- GitHub Actions quality automation during Phase 10

Future testing adoption must remain compatible with static pre-rendering and
GitHub Pages.

Tooling compatibility note: ESLint 10.17.0 is incompatible with
`eslint-plugin-react` 7.37.5 because that plugin declares an ESLint peer range
ending in 9.x. ESLint 9.39.5 is therefore the compatible peer set used here.
npm reports ESLint 9.39.5 as deprecated and no longer supported; this is a
documented tooling limitation pending a compatible React plugin release or a
later owner-approved tooling decision.

## 20. GitHub Pages deployment

The intended deployment target is the personal GitHub Pages domain root:

- Approved repository name: `heetpatel09.github.io`
- Approved base path: `/`
- Deployment is not configured or performed by the current implementation
- GitHub Actions is not configured
- The deployed remote repository name has not been reconciled and must not be assumed

The static production output is `build/client`. GitHub Pages routing behavior, direct nested-route requests, and 404 handling require deployed verification.

## 21. Deferred technical debt

### TD-001: Tailwind dark variant synchronization

Status: Resolved during Task 007 and verified in the browser.

The Tailwind CSS v4 `dark:` custom variant follows an explicit
`data-theme="dark"` attribute and falls back to system dark mode only when the
root has no `data-theme` attribute. Explicit light mode therefore overrides a
dark system preference, and explicit dark mode overrides a light system
preference. This matches the semantic token behavior.

### DOC-002: State-management documentation refinement

Status: Resolved during Task 007.

The implemented context, preference and resolved-theme distinction,
localStorage persistence, system synchronization, cross-tab behavior,
pre-rendering and hydration strategy are documented above. Router state,
URL-based shareable state, and conditional future `useReducer` adoption are
distinguished as framework behavior or future guidance.

### TD-002: ESLint version compatibility

Status: Open, owner approved.

Priority: Medium.

Current implementation:

- ESLint 9.39.5
- @eslint/js 9.39.5
- Existing compatible React linting dependencies

Reason:

The preferred ESLint 10 release is not declared compatible by the installed
eslint-plugin-react version. The current ESLint 9 release was reported as
deprecated and unsupported.

Risk:

- Lack of ongoing maintenance and fixes
- Potential future security advisories
- Compatibility problems with future dependency releases

Temporary mitigation:

- Preserve the currently verified dependency set
- Maintain package-lock.json
- Use reproducible installations
- Review dependency advisories
- Avoid forced peer-dependency resolution

Resolution criteria:

- Adopt a supported ESLint release
- Establish a compatible React linting configuration
- Preserve essential TypeScript, React, Hooks, and architecture rule coverage
- Pass positive, negative, and regression verification

Resolution deadline:

Before Phase 10 quality automation, or earlier if security or compatibility
issues arise.

### Other pending work

- Dynamic project metadata
- Comprehensive keyboard and reduced-motion testing
- Repository naming and remote reconciliation in Phase 4.9
- GitHub Pages deployment and deployed-routing verification

## 22. Repository governance

### GitHub Flow

`main` is the stable, production-oriented branch. Minor documentation changes
and low-risk formatting corrections may be made directly on `main`.
Substantial features, shared layout work, architectural changes, dependency
upgrades, experiments, and significant bug fixes use dedicated short-lived
branches. Use descriptive kebab-case names with these prefixes:

- `feat/`
- `fix/`
- `refactor/`
- `chore/`
- `docs/`
- `experiment/`
- `test/`

Verify implementation changes and obtain owner approval before integration.
Remove completed branches when safe. Do not rewrite shared history. The
Phase 4.9 repository-foundation commits are an explicitly approved, one-time
exception to the normal direct-to-`main` policy.

### Commit conventions

Use `type(optional-scope): imperative description` with an approved type:
`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`,
`chore`, or `revert`. Write English subjects with lowercase descriptions, an
imperative verb, and no trailing period. Keep subjects to 72 characters or
fewer where practical. Scopes are optional and should be meaningful.

Commit by logical implementation responsibility. Add explanatory bodies for
substantial changes, include phase or technical-debt references when useful,
and document breaking changes. Do not use emojis in commit messages or rewrite
existing commit history. These conventions are manually enforced; no Git-hook
tooling is required.

### Verification

`npm run check` is the authoritative automated quality gate. Run it before
integrating application changes or committing directly to `main`. It covers
framework type generation and TypeScript checking, ESLint, Prettier validation,
and the production build. Automated checks do not replace functional testing,
accessibility verification, or architectural review.

### Security and privacy

- Never commit private credentials, real secrets, or environment files.
- Environment examples use placeholders, never real secrets.
- Public professional contact information requires owner approval.
- Keep sensitive personal documents private. Review resumes and certificates
  before publication.
- Team photographs and collaborative materials require appropriate permissions.
- Inspect project screenshots and datasets for sensitive information.
- Files in `public/` may be directly accessible after deployment.
- Client-bundled data is public, not private. Values exposed to client code,
  including `VITE_`-prefixed values, can appear in the production bundle.
- Private API credentials require an appropriate server-side mechanism.
- Investigate credential exposure and revoke or rotate affected credentials
  where appropriate. History rewriting requires explicit owner approval.

### Dependency hygiene

Use `npm ci` for reproducible installs and `npm install` for intentional
dependency changes. Commit `package.json` and `package-lock.json` together.
Check compatibility and security advisories before upgrades; avoid forced
dependency resolution and do not blindly approve installation scripts.
Dependency-update pull requests require verification and owner approval.

### Editor configuration

Share VS Code recommendations, settings, or tasks only when they serve a genuine
collaborative purpose. Keep personal editor settings excluded. Do not impose
mandatory editor settings as part of the repository foundation.

### Asset management

Prefer optimized WebP or PNG screenshots; optimized WebP or AVIF photographs;
SVG icons and diagrams where appropriate; licensed WOFF2 fonts; optimized PDF
resumes; and carefully optimized or externally hosted videos. Use representative
dataset samples rather than unnecessary large datasets, and consider external
hosting for large model files when justified. Do not introduce Git LFS
initially. Preserve licensing, attribution, privacy, and permission
requirements for every asset.

### Releases and milestones

Reserve the annotated `foundation-v1` tag for successful completion and owner
approval of Phase 4.10. Engineering milestone tags are optional. Use `v0.x.x`
for pre-release versions when appropriate; the proposed first approved public
product release is `v1.0.0`. Product releases and engineering milestones are
distinct. GitHub Pages deployment remains deferred to Phase 11.

## 23. Hybrid licensing and contributions

See [LICENSE](../LICENSE) for the MIT grant and
[CONTENT_LICENSE.md](../CONTENT_LICENSE.md) for its scope and ownership
boundaries.

The root `LICENSE` grants the MIT License only for original portfolio software
code that Heet Patel has authority to license. Covered code may include original
components, reusable logic, hooks, utilities, layout implementation, styling
implementation, and build or configuration code. This does not make every file
under `src/` MIT-licensed.

Personal biography, professional history, resume content, personal photographs,
portfolio branding and identity, original artwork and illustrations, project
case studies and written content, certificates, academic documents, and other
personal material are reserved unless separately licensed in writing.
Original protected content carries the notice: “Copyright © 2026 Heet Patel.
All rights reserved.”

Mixed-content files are covered by the same distinction: the MIT grant may
cover eligible software logic, but embedded personal text, branding, artwork,
or other excluded material is not included. Do not use directory location alone
to determine licensing scope.

Third-party libraries, fonts, icons, and assets retain their applicable
licenses and notices. Collaborative or team project material remains subject
to actual ownership and permissions; do not relicense it without authority.
External contributions require appropriate rights to incorporate. Review
provenance and rights for AI-assisted material, and obtain publication or reuse
permission for university or employer material where applicable. Attribution
does not establish ownership. No trademark registration or other unestablished
legal right is claimed.

The repository welcomes bug reports, constructive feedback, feature
suggestions, software-improvement pull requests, and reuse of code under its
applicable license. The owner retains control over contribution acceptance and
merging. No contributor agreement is introduced.

## 24. Extending the architecture

- Add files to existing directories only when they have immediate responsibilities.
- Add route modules through `src/routes.ts`.
- Derive project routes from `src/data/projects.ts`.
- Preserve SSR-disabled and build-time pre-render configuration.
- Keep presentation out of data and content modules.
- Prefer direct imports and meaningful public interfaces.
- Avoid speculative abstractions, barrel exports, and cross-feature private imports.
- Run `npm run check` after application changes. It is the authoritative
  consolidated quality gate.
