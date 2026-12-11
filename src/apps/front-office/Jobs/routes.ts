import { lazyPage, publicRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const Jobs = lazyPage(() => import("./JobsPage/Jobs"));
const TheJobPage = lazyPage(() => import("./TheJobPage/TheJobPage"));

publicRoutes([
  {
    path: URLS.jobs,
    component: Jobs,
  },
  {
    path: URLS.viewJobRoute,
    component: TheJobPage,
  },
]);
