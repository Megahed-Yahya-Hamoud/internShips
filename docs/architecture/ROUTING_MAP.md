# Routing & Providers Architecture

## Bootstrap & Provider Initialization Order

1. `src/main.tsx` imports:
   - `src/shared/apps-list.ts` -> calls `setApps([frontOfficeApp])` using `src/apps/front-office/front-office-modules.json`.
   - `src/shared/config.ts`:
     1. `src/shared/definitions.d.ts`
     2. `src/shared/initial-config.ts` (sets up `@mongez/encryption` + `@mongez/cache` driver)
     3. Configures `@mongez/react-helmet`, localization (`en` / `ar`), and `setRouterConfigurations(routerConfigurations)`.
   - Calls `startApplication()`.
2. When a route matches a module entry in `front-office-modules.json`, `@mongez/react-router` dynamically imports:
   - App provider (`src/apps/front-office/front-office-provider.ts`) -> loads `design-system` & `locales`.
   - Root wrapper (`src/apps/front-office/App/index.tsx`) -> wraps the tree in `MantineProvider` > `ModalsProvider` > `Notifications`.
   - Module provider (`src/apps/front-office/<Module>/provider.ts`) -> imports `./routes`.
3. Each `routes.ts` wraps page imports with `lazyPage()` (`React.lazy` + `<Suspense fallback={<ProgressBar />}>`), providing both **module-level** and **per-page** code splitting.

## Route Groups & Middleware (`src/apps/front-office/utils/router.tsx`)

- `publicRoutes(routes)`: Attaches `BaseLayout` without auth guards. Used by `home`, `InternShips`, `Jobs`, `Courses`.
- `reverseGuardedRoutes(routes)`: Attaches `BaseLayout` + `ReverseGuardian` middleware. Used by `Login` and `Register` to redirect already authenticated users to `/`.
- `guardedRoutes(routes)` & `accountRoutes(routes)`: Attaches `Guardian` middleware (`src/apps/front-office/account/middleware/index.tsx`), redirecting unauthenticated users to `/login`.

## Module Entry Registry (`front-office-modules.json`)

```mermaid
flowchart TD
    Main["src/main.tsx"] --> AppsList["setApps([front-office-modules.json])"]
    Main --> Config["src/shared/config.ts"]
    Config --> InitCfg["initial-config.ts (Cache & Encryption)"]
    Config --> RouterCfg["router-configurations.ts (Lazy Loaders + /404 Fallback)"]

    RouterCfg --> AppProvider["front-office-provider.ts (design-system + locales)"]
    RouterCfg --> RootApp["App/index.tsx (MantineProvider > ModalsProvider > Notifications)"]

    RouterCfg --> ModHome["home/provider.ts -> /, /404"]
    RouterCfg --> ModIntern["InternShips/provider.ts -> /internships, /internships/:id"]
    RouterCfg --> ModJobs["Jobs/provider.ts -> /jobs, /jobs/:id"]
    RouterCfg --> ModCourses["Courses/provider.ts -> /courses, /courses/:id, /big-courses, /big-courses/:id"]
    RouterCfg --> ModLogin["Login/provider.ts -> /login (ReverseGuardian)"]
    RouterCfg --> ModReg["Register/provider.ts -> /register (ReverseGuardian)"]
```
