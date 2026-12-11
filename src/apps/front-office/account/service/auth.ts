import { ENDPOINTS } from "shared/api/endpoints";
import { httpClient } from "shared/api/http-client";

/**
 * Get Guest token
 */
export function getGuestToken() {
  return httpClient.post(ENDPOINTS.auth.guestLogin);
}

/**
 * Perform login
 */
export function login(data: any) {
  return httpClient.post(ENDPOINTS.auth.login, data);
}

/**
 * Create new account
 */
export function register(data: any) {
  return httpClient.post(ENDPOINTS.auth.register, data);
}

/**
 * Get current user data
 */
export function getMe() {
  return httpClient.get(ENDPOINTS.auth.me);
}

/**
 * Edit user profile
 */
export function editProfile(data: any) {
  return httpClient.post(ENDPOINTS.auth.me, data);
}

/**
 * Change password
 */
export function changePassword(data: any) {
  return httpClient.post(ENDPOINTS.auth.changePassword, data);
}

/**
 * Forget password request
 */
export function forgetPassword(data: any) {
  return httpClient.post(ENDPOINTS.auth.forgetPassword, data);
}

/**
 * Verify forget password code
 */
export function verifyForgetPassword(data: any) {
  return httpClient.post(ENDPOINTS.auth.verifyCode, data);
}

/**
 * Reset password
 */
export function resetPassword(data: any) {
  return httpClient.post(ENDPOINTS.auth.resetPassword, data);
}

/**
 * Register verification code
 */
export function verifyCode(data: any) {
  return httpClient.post(ENDPOINTS.auth.registerVerifyCode, data);
}

/**
 * Login using google
 */
export function loginByGoogle(token: string) {
  return httpClient.post(ENDPOINTS.auth.googleLogin, { token });
}

/**
 * Login using facebook
 */
export function loginByFacebook(token: string) {
  return httpClient.post(ENDPOINTS.auth.facebookLogin, { token });
}
