# The Open Workshop

Personal engineering portfolio for Heet Patel.

The project is an in-progress, static-first portfolio application built with React, TypeScript, Vite, React Router Framework Mode, and Tailwind CSS. The current implementation includes a shared responsive navbar and footer, section-first homepage navigation, an interactive Engineering Nexus hero, a persistent Light/Dark/System theme, self-hosted typography, build-time pre-rendering, and static 404 output. Remaining homepage sections are placeholder content; the Resume action is unavailable until an approved PDF is supplied.

## Current status

- Runtime SSR is disabled.
- Navigation is browser-history-based.
- Known routes are pre-rendered at build time.
- Light, Dark, and System appearance preferences are shared across routes and persisted locally.
- The shared navbar provides route-aware active states, a responsive accessible navigation drawer, and theme selection.
- The homepage Hero uses typed site metadata and includes a keyboard-accessible Engineering Nexus; its six engineering disciplines support transient previews and persistent selections without route changes.
- Homepage modules and dedicated routes share typed portfolio records for biography, journey milestones, skills, credentials, exploration notes and project case studies.
- The shared workshop footer provides the owner-approved GitHub, LinkedIn, and email links from typed site metadata, a responsive directory, version indicator, and back-to-top action.
- Dedicated routes use reusable, registry-backed breadcrumbs; project-detail labels come from the project registry.
- Framer Motion powers the drawer transition; React Icons provides Lucide interface icons.
- DM Sans and JetBrains Mono are bundled locally with their upstream font licenses.
- The application has no runtime application backend.
- GitHub Pages is the intended deployment platform.
- GitHub Pages deployment and deployed routing verification have not been completed.

## Technology stack

- React 19.3.1
- React DOM 19.3.1
- React Router Framework Mode 8.5.5
- Vite 8.4.5
- TypeScript 6.0.3
- Tailwind CSS 4.3.5
- Framer Motion 15.0.3
- React Icons 5.7.0
- npm 11.21.3
- ESLint 9.39.5
- typescript-eslint 8.77.0
- Prettier 3.10.3

## Prerequisites

Verified local environment:

- Node.js 26.14.0
- npm 11.21.3

Node.js compatibility for React Router and Vite may require a supported current release. This README does not define a broader unsupported minimum-version guarantee.

## Installation

For a reproducible installation from `package-lock.json`, use:

```sh
npm ci
```

`npm ci` installs the lockfile exactly and does not add or update dependencies. Use `npm install` when intentionally adding or updating dependencies.

## Available npm commands

```sh
npm run dev
npm run typecheck
npm run build
npm run preview
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run check
```

### Development

```sh
npm run dev
```

This starts React Router in development mode.

### Type checking

```sh
npm run typecheck
```

This generates framework route types and runs the TypeScript compiler.

### Production build

```sh
npm run build
```

The static production output is written to `build/client`.

### Static preview

```sh
npm run preview
```

This previews the generated static production output. It does not run a runtime application backend.

### Quality checks

```sh
npm run check
```

The consolidated command runs framework route generation and TypeScript typechecking, ESLint, Prettier validation, and the production build.

Run `npm run check` before integrating application changes or committing directly to `main`. Automated checks do not replace functional testing, accessibility verification, or architectural review.

Optional VS Code extensions:

- ESLint
- Prettier - Code formatter

## Repository workflow

`main` is the stable production-oriented branch. Small documentation and
low-risk formatting corrections may be made directly on `main`; substantial
features, architectural changes, dependency upgrades, experiments, and
significant bug fixes use short-lived branches. See
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for branch naming, commit, security,
dependency, and release policies.

## Licensing

The MIT License applies only to original software code the owner has authority
to license. Original personal content and branding remain reserved, and
third-party or collaborative material retains its applicable terms. See
[LICENSE](LICENSE) and [CONTENT_LICENSE.md](CONTENT_LICENSE.md) for the scope
and ownership policy.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the implemented architecture, approved target structure, dependency boundaries, naming conventions, import strategy, asset organization, and deferred technical debt.

## Deployment target

The approved root-domain deployment target is the personal GitHub Pages site for `heetpatel09.github.io`. This repository is not currently deployed, and no GitHub Actions workflow is configured.
