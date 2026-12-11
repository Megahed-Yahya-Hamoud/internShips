export const __DEV__ = import.meta.env.MODE === "development";
export const defaultLocaleCode =
  import.meta.env.APP_DEFAULT_LOCALE_CODE || "en";
export const fallbackLocaleCode =
  import.meta.env.APP_FALLBACK_LOCALE_CODE || defaultLocaleCode;
export const appCode: string = import.meta.env.APP_CODE_NAME || "t";
export const appName = import.meta.env.APP_NAME || "internships";
export const productionBasePath = import.meta.env.APP_BASE_PATH || "/";
export const apiOS = import.meta.env.APP_API_OS || "web";
export const appVersion = import.meta.env.APP_VERSION || "1.0.0";
export const apiBaseUrl =
  import.meta.env.APP_API_URL || "https://internships-api.vercel.app";
export const apiKey = import.meta.env.APP_API_KEY;
export const googleMapApiKey = import.meta.env.GOOGLE_MAP_API_KEY;
export const facebookAppId = import.meta.env.FACEBOOK_APP_ID;
export const facebookAppVersion = import.meta.env.FACEBOOK_APP_VERSION;
export const googleClientId = import.meta.env.GOOGLE_CLIENT_ID;
