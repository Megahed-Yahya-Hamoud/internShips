import { lazyPage, publicRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const HomePage = lazyPage(() => import("./pages/HomePage"));
const NotFoundImage = lazyPage(
  () => import("./../design-system/layouts/page/notFound/NotFoundImage"),
);

publicRoutes([
  {
    path: URLS.home,
    component: HomePage,
  },
  {
    path: URLS.notFound,
    component: NotFoundImage,
  },
]);
