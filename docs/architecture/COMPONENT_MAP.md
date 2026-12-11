# Component Relationship Map

## Architecture Layers

- **Root Providers (`src/apps/front-office/App/index.tsx`)**: `MantineProvider` -> `ModalsProvider` -> `Notifications`.
- **Shared Page Shell (`BaseLayout`)**: Renders `Header`, semantic `<main>`, and `Footer` around every active route page.
- **Shared Reusable Components (`design-system/components/*`)**:
  - `OpportunityFilter` (used by `InternShips` and `Jobs`)
  - `CompaniesMarquee` (used by `Companies`, `TopCompanies`, and `BigCoursesPage`)
  - `GoogleButton` (used by `Register` and `FromInCourse`)
  - `StateFeedback` (`CardsSkeleton`, `DetailSkeleton`, `ErrorState`, `EmptyState`)
  - `Toast` (`toastSuccess`, `toastError`, `toastLoading`)
- **Feature-Specific Components**:
  - Home sections inside `design-system/layouts/` (`PragrapheLogo`, `CardsCarousel`, `LestInternship`, `LestJobs`, `LestCourses`, `LestBigCourses`, `Companies`, `StatsContainer`, `SeactionRegister`)
  - Courses components (`BestStart`, `TopCompanies`, `CountDown`, `CategoryCourses`, `BigCourses`, `CounterLearners`, `LogoInterShips`, `FromInCourse`, `CaroselComment`, `Acordion`)

## Visual Component Tree

```mermaid
flowchart TB
    App["App (MantineProvider + ModalsProvider + Notifications)"]
    App --> BaseLayout["BaseLayout"]

    BaseLayout --> Header["Header"]
    Header --> Search["Search (Mantine Spotlight)"]
    Header --> UserInfo["UserInfo (Desktop Auth)"]
    Header --> UserInfoMob["UserInfoMob (Mobile Auth)"]

    BaseLayout --> Main["Route Page (lazyPage + ProgressBar)"]
    BaseLayout --> Footer["Footer"]

    Main --> HomePage["HomePage"]
    HomePage --> PragrapheLogo
    HomePage --> CardsCarousel
    HomePage --> LestInternship
    HomePage --> LestJobs
    HomePage --> LestCourses
    HomePage --> LestBigCourses
    HomePage --> Companies["Companies"] --> CompaniesMarquee
    HomePage --> StatsContainer
    HomePage --> SeactionRegister

    Main --> InternShips["InternShips"]
    InternShips --> OppFilter1["OpportunityFilter (idPrefix=internship)"]
    InternShips --> Feedback1["StateFeedback (CardsSkeleton / ErrorState / EmptyState)"]

    Main --> TheIntern["TheIntern"]
    TheIntern --> Feedback2["StateFeedback (DetailSkeleton / ErrorState)"]

    Main --> JobsPage["JobsPage"]
    JobsPage --> OppFilter2["OpportunityFilter (idPrefix=job)"]
    JobsPage --> Feedback3["StateFeedback"]

    Main --> TheJobPage["TheJobPage"]
    TheJobPage --> Feedback4["StateFeedback"]

    Main --> CoursesPage["CoursesPage"]
    CoursesPage --> BestStart
    CoursesPage --> TopCompanies --> CompaniesMarquee
    CoursesPage --> CountDown
    CoursesPage --> CategoryCourses
    CoursesPage --> BigCourses
    CoursesPage --> CounterLearners
    CoursesPage --> LogoInterShips

    Main --> CoursePage["CoursePage"]
    CoursePage --> FromInCourse --> GoogleButton
    CoursePage --> CaroselComment

    Main --> BigCoursesPage["BigCoursesPage"]
    BigCoursesPage --> CompaniesMarquee
    BigCoursesPage --> Acordion

    Main --> Register["Register"] --> GoogleButton
    Main --> Login["Login"]
```
