import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource, httpClient } from "shared/api/http-client";
import { TrendingItem } from "shared/types/models";

export function getTrending(signal?: AbortSignal): Promise<TrendingItem[]> {
  return fetchResource<TrendingItem[]>(ENDPOINTS.trending, { signal });
}

// Legacy home endpoint helper
export function getHome() {
  return httpClient.get(ENDPOINTS.home);
}
