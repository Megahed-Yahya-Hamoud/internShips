import { Carousel } from "@mantine/carousel";
import { Skeleton } from "@mantine/core";
import { Link } from "@mongez/react-router";
import { getCourses } from "apps/front-office/Courses/services/courses.service";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import { ErrorState } from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import classes from "./LestCourses.module.css";

export default function LestCourses() {
  const {
    data: courses,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getCourses(signal), []);

  return (
    <section className={classes.up} aria-label="Certification courses">
      <div>
        <p className={classes.certification}>Certification courses</p>
        <p className={classes.fastest}>Fastest way to build your CV</p>
      </div>

      {loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            padding: "0px 40px",
          }}>
          <Skeleton height={300} radius="md" />
          <Skeleton height={300} radius="md" />
          <Skeleton height={300} radius="md" />
        </div>
      )}

      {!loading && error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && courses && courses.length > 0 && (
        <Carousel
          controlsOffset="xs"
          controlSize={40}
          className={classes.carousel}
          slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}
          slideGap={{ base: 12, sm: 16, md: 20 }}
          loop
          align="start">
          {courses.map(course => (
            <Carousel.Slide key={course.id} className={classes.cardSlide}>
              <Link
                to={URLS.viewCourse(course)}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  width: "100%",
                }}>
                <div className={classes.slide}>
                  <SafeImage
                    src={course.img}
                    alt={course.title}
                    loading="lazy"
                    className={classes.img}
                  />
                  <div className={classes.description}>
                    <p
                      style={{
                        margin: " 0px 0px 0px",
                        color: "rgb(104 104 104)",
                        fontSize: "15px",
                        fontWeight: "500",
                      }}>
                      {course.time} Weeks
                    </p>
                    <p
                      style={{
                        margin: " 5px 0px",
                        fontSize: "16px",
                        fontWeight: "600",
                      }}>
                      {course.title}
                    </p>
                    <div style={{ margin: "6px 0px 0px" }}>
                      <span>
                        <i
                          className="fa-solid fa-star"
                          style={{ color: "gold" }}
                          aria-hidden="true"></i>{" "}
                        {course.rate}
                      </span>
                      <span
                        style={{
                          borderLeft: "solid 2px rgb(51 170 238 / 30%)",
                          margin: "0px 8px",
                          padding: "0px 0px 0px 10px",
                        }}>
                        {course.student}
                      </span>
                    </div>
                    <div
                      style={{
                        color: "#008BDC",
                        paddingTop: "5px",
                      }}>
                      <span>
                        Know more{" "}
                        <i
                          className="fa-solid fa-chevron-right"
                          aria-hidden="true"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Carousel.Slide>
          ))}
          <Carousel.Slide className={classes.cardSlide}>
            <div className={classes.linkMore}>
              <Link
                to={URLS.courses}
                style={{
                  width: "100%",
                  textDecoration: "none",
                  textAlign: "start",
                }}>
                <div>
                  <p className={classes.titleLinkMore}>
                    Learn in-demand skills and get certified
                  </p>
                  <p className={classes.viewAll}>View all</p>
                </div>
              </Link>
            </div>
          </Carousel.Slide>
        </Carousel>
      )}
    </section>
  );
}
