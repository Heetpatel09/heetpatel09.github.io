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
- npm with `package-lock.json`

No Tailwind PostCSS configuration or standalone Vite SPA entry point is used. No animation, icon, ESLint, Prettier, CMS, database, authentication, or testing package is currently installed.

## 3. Planned additions

The following technologies or features may be adopted later. They are not currently installed or implemented:

- Framer Motion
- React Icons
- ESLint and TypeScript ESLint
- Prettier
- Markdown content processing
- React theme provider and theme switcher
- Portfolio-specific UI components and feature implementations
- GitHub Actions deployment automation

This distinction is intentional. Approved architecture documents the future, while this file also identifies what is implemented now.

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

| Route | Module |
|---|---|
| `/` | `src/routes/home.tsx` |
| `/about` | `src/routes/about.tsx` |
| `/journey` | `src/routes/journey.tsx` |
| `/projects` | `src/routes/projects.tsx` |
| `/projects/:slug` | `src/routes/project-detail.tsx` |
| `/skills` | `src/routes/skills.tsx` |
| `/credentials` | `src/routes/credentials.tsx` |
| `/explore` | `src/routes/explore.tsx` |
| `*` | `src/routes/not-found.tsx` |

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
├── public/
│   └── 404.html
├── src/
│   ├── data/
│   │   └── projects.ts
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

No dependency-analysis package or automated boundary enforcement is configured.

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

## 17. Asset and content organization

### `src/assets/`

Contains imported fonts, images, illustrations, project screenshots, and technical diagrams. Add meaningful domain-specific subdivisions when justified.

### `public/`

Contains directly accessible static URLs, including documents, resume assets, favicon assets, and `404.html`.

### `src/data/`

Contains typed structured records for profile, navigation, projects, journey, skills, credentials, and experiments. The project registry remains the routing source of truth.

### `src/content/`

Contains long-form Markdown project case studies, experiment documentation, and future technical writing when approved. Stable slugs should associate content with structured records and assets.

Assets and content must respect licensing, attribution, privacy, and permissions. Public assets and client bundles must not contain secrets, private API keys, or sensitive personal information.

Markdown processing infrastructure, real content, and asset downloads are not yet implemented.

## 18. State management

The current foundation uses contextual React mechanisms and framework route state where appropriate. No external state-management library is installed.

Global themes, feature state, and persistent user preferences should be introduced only when a real shared-state requirement exists. Feature-specific state should remain within its feature.

## 19. Testing and code quality

TypeScript strict checking and framework route generation are the current automated checks. The `typecheck` and `build` scripts are the established baseline.

ESLint, Prettier, unit tests, integration tests, and browser automation are planned for later adoption. None are currently configured.

Any future testing adoption should remain compatible with static pre-rendering and GitHub Pages.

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

Semantic theme variables follow system dark mode when no explicit `data-theme` attribute exists. The custom Tailwind `dark:` variant does not follow that system preference. Resolution is deferred to Phase 5.

Do not introduce new dependencies on `dark:` utilities while this remains unresolved.

### Other pending work

- Actual font asset integration
- Theme provider and theme switcher
- Sticky navigation offsets and scrollspy
- Dynamic project metadata
- Comprehensive keyboard and reduced-motion testing
- Repository naming and remote reconciliation in Phase 4.9
- GitHub Pages deployment and deployed-routing verification

## 22. Extending the architecture

- Add files to existing directories only when they have immediate responsibilities.
- Add route modules through `src/routes.ts`.
- Derive project routes from `src/data/projects.ts`.
- Preserve SSR-disabled and build-time pre-render configuration.
- Keep presentation out of data and content modules.
- Prefer direct imports and meaningful public interfaces.
- Avoid speculative abstractions, barrel exports, and cross-feature private imports.
- Run `npm run typecheck` and `npm run build` after application changes.
