# Internships Frontend Architecture Documentation

Welcome to the architecture documentation for the **Internships** frontend platform (React 18 + TypeScript + Vite + Mantine 7 + Mongez Modular Architecture).

> **Interactive Explorer:** Open [architecture.html](./architecture.html) directly in any browser for a searchable, clickable visual map of every route, component, data flow, and style file in the project.

## Documentation Index

| Document | Purpose |
| --- | --- |
| [architecture.html](./architecture.html) | Self-contained interactive architecture dashboard, sitemap, file explorer, component trees, data flow, routing, and styling guide |
| [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) | Complete folder and file navigation guide with dependencies and consumers |
| [SITEMAP.md](./SITEMAP.md) | Application pages, routes, guards, layouts, and navigation paths |
| [COMPONENT_MAP.md](./COMPONENT_MAP.md) | Shared vs page-specific component relationships and parent-child hierarchies |
| [DATA_FLOW.md](./DATA_FLOW.md) | Centralized API config, endpoints, HTTP client, caching, auth state, and hooks |
| [ROUTING_MAP.md](./ROUTING_MAP.md) | Mongez module registration, lazy loading, route helpers, and middleware |
| [STYLING_MAP.md](./STYLING_MAP.md) | Design tokens, global styles, CSS modules, and where-to-edit guide |
| [dependency-map.mmd](./dependency-map.mmd) | Standalone Mermaid dependency graph |

## Quick Start (Development & Build)

1. **Install dependencies** (uses Yarn):
   ```bash
   yarn install
   ```
2. **Start the mock API server** (`json-server` on port `3000` serving `src/apps/front-office/design-system/components/db.json`):
   ```bash
   yarn open-server
   ```
3. **Start the Vite development server**:
   ```bash
   yarn dev
   ```
4. **Configure API Base URL**:
   Edit `APP_API_URL` in `.env` (defaults to `http://localhost:3000`). All API requests flow through `src/shared/api/config.ts`.
5. **Quality checks & production build**:
   ```bash
   yarn tsc
   yarn lint
   yarn build
   ```

## Tech Stack Summary

- **UI & Components:** React `18.2.0`, Mantine `7.5.1` (`@mantine/core`, `@mantine/carousel`, `@mantine/notifications`, `@mantine/modals`, `@mantine/spotlight`, `@mantine/hooks`), `@tabler/icons-react`, FontAwesome 6.5.1 CSS
- **Routing, State & HTTP:** `@mongez/react` `3.0.6`, `@mongez/react-router` `2.3.2`, `@mongez/http` `2.2.6` (Axios), `@mongez/react-atom` `3.3.1`, `@mongez/cache` `1.2.2`, `@mongez/user` `1.0.13`, `@mongez/react-form` `2.1.3`
- **Validation & Utilities:** `formik` `2.4.5`, `yup` `1.3.3`, `react-fast-marquee` `1.6.3`
- **Build & Tooling:** Vite `5.0.12`, TypeScript `5.3.3`, Sass `1.70.0`, ESLint `8.56.0`, Prettier `3.2.4`
