import { lazyPage, reverseGuardedRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const Register = lazyPage(() => import("./component/Register"));

reverseGuardedRoutes([
  {
    path: URLS.auth.register,
    component: Register,
  },
]);
