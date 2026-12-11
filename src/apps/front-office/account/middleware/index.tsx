import { navigateTo } from "@mongez/react-router";
import { isUserAuthenticated } from "apps/front-office/account/atoms/auth-atom";
import URLS from "apps/front-office/utils/urls";

/**
 * Use this middleware if the page requires the user to be logged in
 */
export function Guardian() {
  if (!isUserAuthenticated()) {
    return navigateTo(URLS.auth.login);
  }
  return null;
}

/**
 * Use this middleware if you want to redirect the user to the home page if he/she is logged in
 */
export function ReverseGuardian() {
  if (isUserAuthenticated()) {
    return navigateTo(URLS.home);
  }

  return null;
}
