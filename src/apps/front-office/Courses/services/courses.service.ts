import { ENDPOINTS } from "shared/api/endpoints";
import { fetchResource } from "shared/api/http-client";
import { BigCourse, Course } from "shared/types/models";

export function getCourses(signal?: AbortSignal): Promise<Course[]> {
  return fetchResource<Course[]>(ENDPOINTS.courses.list, { signal });
}

export function getCourseById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Course> {
  return fetchResource<Course>(ENDPOINTS.courses.detail(id), { signal });
}

export function getBigCourses(signal?: AbortSignal): Promise<BigCourse[]> {
  return fetchResource<BigCourse[]>(ENDPOINTS.bigCourses.list, { signal });
}

export function getBigCourseById(
  id: string | number,
  signal?: AbortSignal,
): Promise<BigCourse> {
  return fetchResource<BigCourse>(ENDPOINTS.bigCourses.detail(id), { signal });
}
