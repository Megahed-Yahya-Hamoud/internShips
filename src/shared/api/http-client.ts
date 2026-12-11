import { RunTimeDriver } from "@mongez/cache";
import Endpoint, { setCurrentEndpoint } from "@mongez/http";
import { navigateTo } from "@mongez/react-router";
import user from "apps/front-office/account/user";
import URLS from "apps/front-office/utils/urls";
import { AxiosRequestConfig, AxiosResponse } from "axios";
import { API_CONFIG } from "./config";

/**
 * Shared HTTP client configured from centralized API_CONFIG.
 */
export const httpClient = new Endpoint({
  putToPost: false,
  baseURL: API_CONFIG.baseURL,
  cache: false,
  cacheOptions: {
    driver: new RunTimeDriver(),
    expiresAfter: 60 * 60 * 24 * 7,
  },
  setAuthorizationHeader: () => {
    if (user.isLoggedIn()) {
      return `Bearer ${user.getAccessToken()}`;
    }

    if (!API_CONFIG.apiKey) return;

    return `key ${API_CONFIG.apiKey}`;
  },
});

const endpointEvents = httpClient.events;

endpointEvents.beforeSending(config => {
  const headers: Record<string, any> = config.headers || {};
  headers["Accept"] = API_CONFIG.defaultHeaders.Accept;
  if (API_CONFIG.apiOS) {
    headers["os"] = API_CONFIG.apiOS;
  }
  config.timeout = config.timeout ?? API_CONFIG.timeout;
});

endpointEvents.onSuccess((response: AxiosResponse) => {
  if (response.data?.data) {
    response.data = response.data.data;
  }

  if (response.data?.user) {
    user.login(response.data.user);
  }
});

endpointEvents.onError(response => {
  if (response?.data?.data) {
    response.data = response.data.data;
  }

  if (response?.status === 401) {
    user.logout();
    navigateTo(URLS.auth.login);
  }
});

setCurrentEndpoint(httpClient);

type CacheEntry<T> = {
  data: T;
  expiresAt: number;
};

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function buildCacheKey(
  url: string,
  params?: Record<string, unknown> | string,
): string {
  if (!params) return url;
  if (typeof params === "string") {
    return params ? `${url}?${params}` : url;
  }
  const entries = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .sort(([a], [b]) => a.localeCompare(b));
  if (entries.length === 0) return url;
  const search = new URLSearchParams(
    entries.map(([k, v]) => [k, String(v)]),
  ).toString();
  return `${url}?${search}`;
}

export type FetchResourceOptions = {
  params?: Record<string, unknown> | string;
  cache?: boolean;
  cacheTTLMs?: number;
  signal?: AbortSignal;
};

/**
 * Standardized GET request helper with optional in-memory caching and in-flight deduplication.
 */
export async function fetchResource<T>(
  url: string,
  options: FetchResourceOptions = {},
): Promise<T> {
  const {
    params,
    cache = true,
    cacheTTLMs = API_CONFIG.cacheTTLMs,
    signal,
  } = options;

  const requestKey = buildCacheKey(url, params);

  if (cache) {
    const cached = memoryCache.get(requestKey) as CacheEntry<T> | undefined;
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  // Deduplicate concurrent identical requests unless an AbortSignal is attached
  if (!signal && inFlightRequests.has(requestKey)) {
    return inFlightRequests.get(requestKey) as Promise<T>;
  }

  const axiosConfig: AxiosRequestConfig = { signal };
  let targetUrl = url;
  if (typeof params === "string") {
    targetUrl = params ? `${url}?${params}` : url;
  } else if (params) {
    axiosConfig.params = params;
  }

  const requestPromise = httpClient
    .get(targetUrl, axiosConfig)
    .then(response => {
      const data = response.data as T;
      if (cache) {
        memoryCache.set(requestKey, {
          data,
          expiresAt: Date.now() + cacheTTLMs,
        });
      }
      return data;
    })
    .finally(() => {
      inFlightRequests.delete(requestKey);
    });

  if (!signal) {
    inFlightRequests.set(requestKey, requestPromise);
  }

  return requestPromise;
}

/**
 * Standardized POST request helper.
 */
export async function postResource<TResponse = unknown, TBody = unknown>(
  url: string,
  data: TBody,
  invalidatePrefix?: string,
): Promise<TResponse> {
  const response = await httpClient.post(url, data);
  if (invalidatePrefix) {
    clearApiCache(invalidatePrefix);
  }
  return response.data as TResponse;
}

/**
 * Clear all cached GET responses or those matching a URL prefix.
 */
export function clearApiCache(prefix?: string): void {
  if (!prefix) {
    memoryCache.clear();
    return;
  }
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }
}

/**
 * Normalize Axios, HTTP, or runtime errors into a user-friendly message string.
 */
export function normalizeApiError(
  error: unknown,
  fallback = "Failed to load data. Please check your connection and try again.",
): string {
  if (!error) return fallback;
  if (typeof error === "string") return error;

  const err = error as any;
  if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
    return "";
  }
  const response = err?.response || err;
  if (typeof response?.data?.message === "string") {
    return response.data.message;
  }
  if (typeof response?.data?.error === "string") {
    return response.data.error;
  }
  if (response?.status === 404) {
    return "The requested resource could not be found.";
  }
  if (response?.status >= 500) {
    return "Server error occurred. Please try again later.";
  }
  if (typeof err?.message === "string" && err.message.trim()) {
    return err.message;
  }
  return fallback;
}
