# Styling & Design Structure Map

## Styling Layers

1. **Vendor & Global Styles**:
   - `index.html`: Loads FontAwesome 6.5.1 CSS CDN.
   - `src/apps/front-office/design-system/index.ts`: Imports `@mantine/core/styles.css`, loads Google Font `Cairo` dynamically when `localeCode === "ar"`, and imports `./main.scss`.
   - `src/apps/front-office/App/index.tsx`: Imports `@mantine/notifications/styles.css`.
   - Carousel / Spotlight CSS: `@mantine/carousel/styles.css` and `@mantine/spotlight/styles.css` imported at component level so non-home/non-spotlight chunks stay minimal.
2. **Design Tokens (`src/apps/front-office/design-system/styles/tokens.css`)**:
   Imported at the top of `main.scss`, defining CSS custom properties shared across modules:
   - Colors: `--app-primary` (`#008bdc`), `--app-primary-hover` (`#006aa8`), `--app-accent` (`#00a5ec`), `--app-accent-soft` (`#eefbff`), `--app-surface-blue` (`#eef6ff`), `--app-navy` (`#1e366b`)
   - Text: `--app-text-primary` (`#333333`), `--app-text-secondary` (`#484848`), `--app-text-muted` (`#8a8a8a`)
   - Surfaces & Radii: `--app-bg-page`, `--app-bg-subtle`, `--app-border-light`, `--app-radius-sm` (`6px`), `--app-radius-md` (`10px`), `--app-radius-lg` (`15px`), `--app-shadow-card`
3. **Global Base & Accessibility Rules (`src/apps/front-office/design-system/main.scss`)**:
   - Smooth scroll behavior (`html { scroll-behavior: smooth; }`)
   - Normalized `body` margin/background/font-smoothing
   - Consistent `:focus-visible` keyboard outline for links, buttons, and form controls
4. **Mantine Theme (`src/apps/front-office/design-system/layouts/theme.ts`)**:
   - Exports `theme` and `vars` (`themeToVars(theme)`), used by `LestInternship` and `LestJobs` for active category button borders (`vars.colors.blue[9]`).
5. **Scoped CSS / SCSS Modules**:
   Every layout, shared component, and page uses colocated `.module.css` (or `.module.scss`) files for isolated class scoping.

## Quick Guide: Where to Edit Visual Elements

| Visual Element | File(s) to Edit |
| --- | --- |
| Brand colors, radii, card shadows, focus rings | `src/apps/front-office/design-system/styles/tokens.css`, `src/apps/front-office/design-system/main.scss` |
| Header bar, nav links, login/register buttons | `src/apps/front-office/design-system/layouts/Header/StyleHeader.module.css` |
| Footer layout, links, social bar | `src/apps/front-office/design-system/layouts/Footer/Footer.module.css` |
| Shared filter sidebar inputs & buttons | `src/apps/front-office/design-system/components/OpportunityFilter/OpportunityFilter.module.css` |
| Form wrapper labels & inputs (`@mongez/react-form`) | `src/apps/front-office/design-system/Form/style.module.scss` |
| Home hero & section carousels | `HomePage.scss`, `PragrapheLogo.module.css`, `CardsCarousel.module.css`, `LestInternship.module.css`, `LestJobs.module.css`, `LestCourses.module.css`, `LestBigCourses.module.css`, `Companies.module.css`, `Stats.module.css`, `SeactionRegister.module.css` |
| Internships list & detail pages | `InternShips.module.css`, `TheIntern.module.css` |
| Jobs list & detail pages | `Jobs.module.css`, `TheJobPage.module.css` |
| Courses landing, course detail, & placement course detail | `CoursesPage.module.css`, `CoursePage.module.css`, `BigCoursesPage.module.css`, `BestStart.module.css`, `BigCourses.module.css`, `CategoryCourses.module.css`, `CaroselComment.module.css`, `TopCompanies.module.css`, `Countdown.module.css`, `CounterLearners.module.css`, `LogoInterShips.module.css`, `Acordion.module.css`, `FromInCourse.module.css` |
| Auth pages & 404 page | `Login.module.css`, `Register.module.css`, `NotFoundImage.module.css` |
