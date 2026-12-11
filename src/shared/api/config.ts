import { apiBaseUrl, apiKey, apiOS } from "shared/flags";

/**
 * Single centralized API configuration for the entire application.
 * To change the backend base URL, update APP_API_URL in .env or the fallback below.
 */
export const API_CONFIG = {
  baseURL: apiBaseUrl,
  timeout: 15000,
  cacheTTLMs: 5 * 60 * 1000,
  defaultHeaders: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  apiKey,
  apiOS,
} as const;
