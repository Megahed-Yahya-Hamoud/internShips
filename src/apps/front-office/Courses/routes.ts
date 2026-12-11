import { lazyPage, publicRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const CoursesPage = lazyPage(() => import("./CoursesPage"));
const CoursePage = lazyPage(() => import("./CoursePage/CoursePage"));
const LestBigCourses = lazyPage(
  () => import("../design-system/layouts/sectionBigCourses/LestBigCourses"),
);
const BigCoursesPage = lazyPage(
  () => import("./BigCoursesPage/BigCoursesPage"),
);

publicRoutes([
  {
    path: URLS.courses,
    component: CoursesPage,
  },
  {
    path: URLS.viewCourseRoute,
    component: CoursePage,
  },
  {
    path: URLS.bigCourses,
    component: LestBigCourses,
  },
  {
    path: URLS.viewBigCourseRoute,
    component: BigCoursesPage,
  },
]);
