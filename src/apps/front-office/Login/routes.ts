import { lazyPage, reverseGuardedRoutes } from "apps/front-office/utils/router";
import URLS from "apps/front-office/utils/urls";

const Login = lazyPage(() => import("./component/Login"));

reverseGuardedRoutes([
  {
    path: URLS.auth.login,
    component: Login,
  },
]);
