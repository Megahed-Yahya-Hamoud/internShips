import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource } from "shared/api/http-client";
import { Internship, OpportunityFilters } from "shared/types/models";

export function getInternships(
  filters?: OpportunityFilters | string,
  signal?: AbortSignal,
): Promise<Internship[]> {
  return fetchResource<Internship[]>(ENDPOINTS.internships.list, {
    params: filters,
    signal,
    // Skip cache when dynamic search filters are applied; cache unfiltered list
    cache: !filters || (typeof filters === "string" && filters === ""),
  });
}

export function getInternshipById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Internship> {
  return fetchResource<Internship>(ENDPOINTS.internships.detail(id), {
    signal,
  });
}
