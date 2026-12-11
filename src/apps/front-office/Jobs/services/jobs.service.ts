import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource } from "shared/api/http-client";
import { Job, OpportunityFilters } from "shared/types/models";

export function getJobs(
  filters?: OpportunityFilters | string,
  signal?: AbortSignal,
): Promise<Job[]> {
  return fetchResource<Job[]>(ENDPOINTS.jobs.list, {
    params: filters,
    signal,
    cache: !filters || (typeof filters === "string" && filters === ""),
  });
}

export function getJobById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Job> {
  return fetchResource<Job>(ENDPOINTS.jobs.detail(id), { signal });
}
