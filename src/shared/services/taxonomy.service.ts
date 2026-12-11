import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource } from "shared/api/http-client";

/**
 * Shared taxonomy lookups (categories and frameworks) cached in memory across modules.
 */
export function getCategories(signal?: AbortSignal): Promise<string[]> {
  return fetchResource<string[]>(ENDPOINTS.categories, { signal });
}

export function getFrameworks(signal?: AbortSignal): Promise<string[]> {
  return fetchResource<string[]>(ENDPOINTS.frameworks, { signal });
}
