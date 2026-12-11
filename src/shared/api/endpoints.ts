/**
 * Centralized API endpoint definitions grouped by domain.
 * Components and services should reference these keys instead of raw URL strings.
 */
export const ENDPOINTS = {
  home: "/home",
  trending: "/trending",
  categories: "/categories",
  frameworks: "/framework",
  internships: {
    list: "/internships",
    detail: (id: string | number) => `/internships/${id}`,
  },
  jobs: {
    list: "/jobs",
    detail: (id: string | number) => `/jobs/${id}`,
  },
  courses: {
    list: "/courses",
    detail: (id: string | number) => `/courses/${id}`,
  },
  bigCourses: {
    list: "/bigCourses",
    detail: (id: string | number) => `/bigCourses/${id}`,
  },
  users: {
    list: "/users",
  },
  auth: {
    guestLogin: "/login/guests",
    login: "/login",
    register: "/register",
    me: "/me",
    changePassword: "/change-password",
    forgetPassword: "/forget-password",
    verifyCode: "/verify-code",
    resetPassword: "/reset-password",
    registerVerifyCode: "/register/verify-code",
    googleLogin: "/login/google",
    facebookLogin: "/login/facebook",
  },
} as const;
