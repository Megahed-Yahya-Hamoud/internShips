# Data Flow & Centralized API Architecture

## Overview

All network communication is centralized around three layers:

1. **Configuration & Endpoints (`src/shared/api/`)**:
   - `src/shared/api/config.ts`: Reads `apiBaseUrl` from `src/shared/flags.tsx` (`import.meta.env.APP_API_URL`, configured in `.env`, defaulting to `http://localhost:3000`).
   - `src/shared/api/endpoints.ts`: Defines every API path (`ENDPOINTS.trending`, `ENDPOINTS.categories`, `ENDPOINTS.frameworks`, `ENDPOINTS.internships.*`, `ENDPOINTS.jobs.*`, `ENDPOINTS.courses.*`, `ENDPOINTS.bigCourses.*`, `ENDPOINTS.users.list`, `ENDPOINTS.auth.*`).
   - `src/shared/api/http-client.ts`: Configures the shared `@mongez/http` `Endpoint` instance with request headers (`Accept`, `os`, `Authorization`), `onSuccess` payload normalization, `onError` 401 redirect, `normalizeApiError()`, plus `fetchResource()` (5-minute in-memory TTL cache + in-flight request deduplication) and `postResource()`.
2. **Domain Services**:
   - `src/shared/services/taxonomy.service.ts` (`getCategories`, `getFrameworks`)
   - `src/apps/front-office/home/services/home-service.ts` (`getTrending`, `getHome`)
   - `src/apps/front-office/InternShips/services/internships.service.ts` (`getInternships`, `getInternshipById`)
   - `src/apps/front-office/Jobs/services/jobs.service.ts` (`getJobs`, `getJobById`)
   - `src/apps/front-office/Courses/services/courses.service.ts` (`getCourses`, `getCourseById`, `getBigCourses`, `getBigCourseById`)
   - `src/apps/front-office/Register/services/register-services.ts` (`postUserData`, `getUserData`)
   - `src/apps/front-office/account/service/auth.ts` (Mongez auth API helpers)
3. **Hooks & State Management**:
   - `src/shared/hooks/useAsyncResource.ts`: Manages `{ data, loading, error, refetch }` with `AbortController` cleanup so stale responses never overwrite newer queries.
   - `src/apps/front-office/account/atoms/auth-atom.ts`: Reactive `@mongez/react-atom` (`authAtom`) synchronized with `@mongez/cache` (`loggedInUser`) and `@mongez/user` (`account/user`).

## Data Flow Diagram

```mermaid
flowchart LR
    Env[".env (APP_API_URL)"] --> Flags["src/shared/flags.tsx"]
    Flags --> Config["src/shared/api/config.ts (API_CONFIG)"]
    Endpoints["src/shared/api/endpoints.ts (ENDPOINTS)"] --> Services

    Config --> HttpClient["src/shared/api/http-client.ts (httpClient + fetchResource + Cache)"]
    DB["json-server / API Server"] <--> HttpClient

    subgraph Services["Domain API Services"]
      HomeSvc["home-service.ts"]
      TaxSvc["taxonomy.service.ts"]
      InternSvc["internships.service.ts"]
      JobsSvc["jobs.service.ts"]
      CourseSvc["courses.service.ts"]
      RegSvc["register-services.ts"]
    end

    HttpClient <--> Services

    Services --> Hook["useAsyncResource Hook"]
    Hook --> HomeSections["Home Sections (Trending, Internships, Jobs, Courses, BigCourses)"]
    Hook --> OppFilter["OpportunityFilter (Frameworks & Categories)"]
    Hook --> ListDetailPages["InternShips / TheIntern / Jobs / TheJobPage / CoursesPage / CoursePage / BigCoursesPage"]

    RegSvc --> AuthFlow["Login / Register / FromInCourse"]
    AuthFlow --> AuthAtom["authAtom + cache + user"]
    AuthAtom --> AuthConsumers["Header / UserInfo / UserInfoMob / Guards / Apply & Enroll Actions"]
```

## Page-to-Data Source Matrix

| Page / Component | Hook / State | Service Call | Endpoint |
| --- | --- | --- | --- |
| `CardsCarousel` | `useAsyncResource` | `getTrending()` | `GET /trending` |
| `LestInternship` | `useAsyncResource` | `getInternships()`, `getCategories()` | `GET /internships`, `GET /categories` |
| `LestJobs` | `useAsyncResource` | `getJobs()`, `getCategories()` | `GET /jobs`, `GET /categories` |
| `LestCourses` | `useAsyncResource` | `getCourses()` | `GET /courses` |
| `LestBigCourses` | `useAsyncResource` | `getBigCourses()` | `GET /bigCourses` |
| `InternShips` | `useAsyncResource` | `getInternships(filterQuery)` | `GET /internships?...` |
| `TheIntern` | `useAsyncResource`, `useAuth` | `getInternshipById(id)` | `GET /internships/:id` |
| `JobsPage` | `useAsyncResource` | `getJobs(filterQuery)` | `GET /jobs?...` |
| `TheJobPage` | `useAsyncResource`, `useAuth` | `getJobById(id)` | `GET /jobs/:id` |
| `OpportunityFilter` | `useAsyncResource` | `getFrameworks()`, `getCategories()` | `GET /framework`, `GET /categories` |
| `CategoryCourses` | `useAsyncResource` | `getCourses()` | `GET /courses` |
| `BigCourses` | `useAsyncResource` | `getBigCourses()` | `GET /bigCourses` |
| `CoursePage` | `useAsyncResource`, `useAuth` | `getCourseById(id)` | `GET /courses/:id` |
| `BigCoursesPage` | `useAsyncResource`, `useAuth` | `getBigCourseById(id)` | `GET /bigCourses/:id` |
| `Login` | `useAuth` | `getUserData(credentials)` | `GET /users?email=...&password=...` |
| `Register` / `FromInCourse` | Form submit | `postUserData(payload)` | `POST /users` |
| `Header` / `UserInfo` / `UserInfoMob` | `useAuth` | Reactive `authAtom` | `cache("loggedInUser")` |
