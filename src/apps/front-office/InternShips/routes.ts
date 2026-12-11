import { lazyPage, publicRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const InternShips = lazyPage(() => import("./InternshipsPage/InternShips"));
const TheIntern = lazyPage(() => import("./TheInternPage/TheIntern"));

publicRoutes([
  {
    path: URLS.internships,
    component: InternShips,
  },
  {
    path: URLS.viewInternRoute,
    component: TheIntern,
  },
]);
