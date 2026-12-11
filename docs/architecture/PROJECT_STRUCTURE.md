# Project Structure & File Navigation Guide

## Top-Level Layout

```text
src/
├── main.tsx                        # Application bootstrap entry point
├── shared/                         # Cross-app core config, API layer, types, hooks, data, assets
│   ├── api/                        # Centralized API config, endpoints, HTTP client & cache
│   ├── data/                       # Shared static datasets (partner companies)
│   ├── hooks/                      # Generic reusable React hooks (useAsyncResource)
│   ├── services/                   # Shared taxonomy API service (categories, frameworks)
│   ├── types/                      # Shared domain TypeScript models
│   ├── localization/               # JSON locale translation files
│   └── assets/                     # Static flags and icons
└── apps/
    └── front-office/               # Main user-facing application
        ├── front-office-modules.json
        ├── front-office-provider.ts
        ├── App/                    # Root Mantine/Modals/Notifications providers
        ├── account/                # Reactive auth atom, user instance, middleware, auth service
        ├── design-system/          # Global tokens, layouts, reusable UI components, Form controls
        ├── home/                   # Home landing module (/) and 404 route (/404)
        ├── InternShips/            # Internships listing & detail module
        ├── Jobs/                   # Jobs listing & detail module
        ├── Courses/                # Courses, Placement Guarantee Courses, details & inline signup
        ├── Login/                  # Login page module
        ├── Register/               # Registration page module
        └── utils/                  # Router helpers, URLS registry, localization & error helpers
```

## Key Files Reference

| File Path | Responsibility | Depends On | Used By | Scope |
| --- | --- | --- | --- | --- |
| `src/main.tsx` | Registers apps and config, calls `startApplication()` | `shared/apps-list.ts`, `shared/config.ts` | Vite `index.html` | Shared Entry |
| `src/shared/flags.tsx` | Reads `APP_*` environment flags with safe defaults | `import.meta.env` | `shared/api/config.ts`, `shared/config.ts`, `shared/initial-config.ts`, `shared/router-configurations.ts` | Shared |
| `src/shared/api/config.ts` | Single source of truth for `baseURL`, `timeout`, headers, `cacheTTLMs` | `shared/flags.tsx` | `shared/api/http-client.ts` | Shared |
| `src/shared/api/endpoints.ts` | Centralized domain API endpoint paths | None | All domain services | Shared |
| `src/shared/api/http-client.ts` | `@mongez/http` `Endpoint`, auth headers, error normalization, `fetchResource` TTL cache & request deduplication | `shared/api/config.ts`, `account/user`, `utils/urls.ts` | All domain services, `shared/endpoint.ts` | Shared |
| `src/shared/hooks/useAsyncResource.ts` | Standardized `{ data, loading, error, refetch }` hook with `AbortController` | `shared/api/http-client.ts` | Home sections, InternShips, Jobs, Courses, `OpportunityFilter` | Shared |
| `src/shared/services/taxonomy.service.ts` | Cached `getCategories()` and `getFrameworks()` API calls | `shared/api/endpoints.ts`, `shared/api/http-client.ts` | `LestInternship`, `LestJobs`, `OpportunityFilter` | Shared |
| `src/shared/types/models.ts` | Domain types (`Internship`, `Job`, `Course`, `BigCourse`, `TrendingItem`, `UserAccount`) | None | Services & UI pages | Shared |
| `src/shared/data/companies.ts` | Partner company logo list for marquees | None | `CompaniesMarquee` | Shared |
| `src/apps/front-office/App/index.tsx` | Root provider tree (`MantineProvider`, `ModalsProvider`, `Notifications`) | `@mantine/*` | `shared/router-configurations.ts` | Shared Root |
| `src/apps/front-office/account/atoms/auth-atom.ts` | Reactive `authAtom`, `useAuth()`, `setLoggedInUser()`, `clearLoggedInUser()`, `isUserAuthenticated()` | `@mongez/react-atom`, `@mongez/cache`, `account/user` | `Header`, `UserInfo`, `UserInfoMob`, `TheIntern`, `TheJobPage`, `CoursePage`, `BigCoursesPage`, `Login`, `middleware` | Shared Auth |
| `src/apps/front-office/account/middleware/index.tsx` | `Guardian` and `ReverseGuardian` route guards | `account/atoms/auth-atom.ts`, `utils/urls.ts` | `utils/router.tsx` | Shared Auth |
| `src/apps/front-office/utils/urls.ts` | Centralized route paths and URL builders | None | `Header`, `Footer`, `Search`, cards, pages, routes | Shared |
| `src/apps/front-office/utils/router.tsx` | `lazyPage` Suspense wrapper + `publicRoutes`, `reverseGuardedRoutes`, `guardedRoutes`, `accountRoutes` | `@mongez/react-router`, `BaseLayout`, `ProgressBar`, `account/middleware` | All module `routes.ts` | Shared Routing |
| `src/apps/front-office/design-system/components/OpportunityFilter/OpportunityFilter.tsx` | Shared accessible filter sidebar with framework & category suggestions | `useAsyncResource`, `taxonomy.service.ts` | `InternShips.tsx`, `Jobs.tsx` | Shared UI |
| `src/apps/front-office/design-system/components/StateFeedback/StateFeedback.tsx` | `CardsSkeleton`, `DetailSkeleton`, `ErrorState`, `EmptyState` | `@mantine/core`, `@tabler/icons-react` | `InternShips`, `TheIntern`, `Jobs`, `TheJobPage`, `CoursePage`, `BigCoursesPage`, Home sections | Shared UI |
| `src/apps/front-office/design-system/components/CompaniesMarquee/CompaniesMarquee.tsx` | Shared company logo marquee | `react-fast-marquee`, `shared/data/companies.ts` | `Companies.jsx`, `TopCompanies.jsx`, `BigCoursesPage.tsx` | Shared UI |
| `src/apps/front-office/design-system/components/GoogleButton/GoogleButton.tsx` | Shared Google OAuth button | `@mantine/core` | `Register.tsx`, `FromInCourse.tsx` | Shared UI |
| `src/apps/front-office/InternShips/services/internships.service.ts` | `getInternships()`, `getInternshipById()` | `ENDPOINTS`, `fetchResource` | `InternShips.tsx`, `TheIntern.tsx`, `LestInternship.tsx` | Feature |
| `src/apps/front-office/Jobs/services/jobs.service.ts` | `getJobs()`, `getJobById()` | `ENDPOINTS`, `fetchResource` | `Jobs.tsx`, `TheJobPage.tsx`, `LestJobs.tsx` | Feature |
| `src/apps/front-office/Courses/services/courses.service.ts` | `getCourses()`, `getCourseById()`, `getBigCourses()`, `getBigCourseById()` | `ENDPOINTS`, `fetchResource` | `CoursePage`, `BigCoursesPage`, `BigCourses`, `CategoryCourses`, `LestCourses`, `LestBigCourses` | Feature |
| `src/apps/front-office/Register/services/register-services.ts` | `postUserData()`, `getUserData()` | `ENDPOINTS`, `fetchResource`, `postResource` | `Register.tsx`, `Login.tsx`, `FromInCourse.tsx` | Feature |
| `src/apps/front-office/home/services/home-service.ts` | `getTrending()`, `getHome()` | `ENDPOINTS`, `fetchResource`, `httpClient` | `CardsCarousel.tsx` | Feature |
