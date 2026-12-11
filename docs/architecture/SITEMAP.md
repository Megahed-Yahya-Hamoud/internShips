# Application Sitemap

All application routes are defined inside `src/apps/front-office/*/routes.ts` using URL constants from `src/apps/front-office/utils/urls.ts` and registered lazily via `src/apps/front-office/front-office-modules.json`.

## Route Inventory

| Route Path | Page Component | Module | Access | Layout | Primary Navigation Entry Points |
| --- | --- | --- | --- | --- | --- |
| `/` | `HomePage` | `home` | Public | `BaseLayout` | Header logo, Header `Home` link, Spotlight `Home`, 404 `Get back to home page` |
| `/internships` | `InternShips` | `InternShips` | Public | `BaseLayout` | Header `Internships`, Spotlight, Footer links, Home `View internships` slide |
| `/internships/:id` | `TheIntern` | `InternShips` | Public (Apply checks auth) | `BaseLayout` | Internship cards on `HomePage` (`LestInternship`) & `InternShips` |
| `/jobs` | `JobsPage` | `Jobs` | Public | `BaseLayout` | Header `Jobs`, Spotlight, Footer links, Home `View jobs` slide |
| `/jobs/:id` | `TheJobPage` | `Jobs` | Public (Apply checks auth) | `BaseLayout` | Job cards on `HomePage` (`LestJobs`) & `Jobs` |
| `/courses` | `CoursesPage` | `Courses` | Public | `BaseLayout` | Header `Courses`, Spotlight, Footer `Certification courses`, Home `View all` slide |
| `/courses/:id` | `CoursePage` | `Courses` | Public (Enroll/inline signup checks auth) | `BaseLayout` | Course cards in `LestCourses` (`HomePage`) & `CategoryCourses` (`CoursesPage`) |
| `/big-courses` | `LestBigCourses` | `Courses` | Public | `BaseLayout` | Footer `Placement guarantee courses`, Mobile search `Placement courses` |
| `/big-courses/:id` | `BigCoursesPage` | `Courses` | Public (Apply checks auth) | `BaseLayout` | Big course cards in `LestBigCourses` (`HomePage`) & `BigCourses` (`CoursesPage`) |
| `/login` | `Login` | `Login` | Reverse-Guarded (guests only) | `BaseLayout` | Header `Log in`, Register `Login`, Course inline form `Login` |
| `/register` | `Register` | `Register` | Reverse-Guarded (guests only) | `BaseLayout` | Header `Register`, Home CTA `Register now`, Login `Register now`, Detail Apply redirect |
| `/404` | `NotFoundImage` | `home` | Public (Fallback redirect) | `BaseLayout` | Any unmatched route (`routerConfigurations.notFound`) |

## Sitemap Diagram

```mermaid
flowchart TD
    Root["/ (HomePage) [Public]"]
    NotFound["/404 (NotFoundImage) [Public Fallback]"]

    Internships["/internships (InternShips) [Public]"]
    InternDetail["/internships/:id (TheIntern) [Public]"]

    Jobs["/jobs (JobsPage) [Public]"]
    JobDetail["/jobs/:id (TheJobPage) [Public]"]

    Courses["/courses (CoursesPage) [Public]"]
    CourseDetail["/courses/:id (CoursePage) [Public]"]
    BigCourses["/big-courses (LestBigCourses) [Public]"]
    BigCourseDetail["/big-courses/:id (BigCoursesPage) [Public]"]

    Login["/login (Login) [ReverseGuardian]"]
    Register["/register (Register) [ReverseGuardian]"]

    Root --> Internships
    Root --> InternDetail
    Root --> Jobs
    Root --> JobDetail
    Root --> Courses
    Root --> CourseDetail
    Root --> BigCourseDetail
    Root --> Register

    Internships --> InternDetail
    Jobs --> JobDetail
    Courses --> CourseDetail
    Courses --> BigCourseDetail
    BigCourses --> BigCourseDetail

    InternDetail -.->|Unauthenticated Apply| Register
    JobDetail -.->|Unauthenticated Apply| Register
    BigCourseDetail -.->|Unauthenticated Apply| Register
    CourseDetail -->|Inline Form Login| Login

    Login <--> Register
    NotFound --> Root
```
