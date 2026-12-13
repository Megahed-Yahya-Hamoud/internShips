import { Grid, Skeleton } from "@mantine/core";
import { Link } from "@mongez/react-router";
import { getBigCourses } from "apps/front-office/Courses/services/courses.service";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import { ErrorState } from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import classes from "./BigCourses.module.css";

export default function BigCourses() {
  const {
    data: bigCourses,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getBigCourses(signal), []);

  return (
    <div id="months" className={classes.backBigCourses}>
      <div className={classes.parent}>
        <div className={classes.titleBigCourses}>
          <span className={classes.placement}>PLACEMENT GUARANTEE COURSES</span>
          <span className={classes.months}>4-12 months</span>
        </div>
        <div>
          <span className={classes.dash}></span>
          <span className={classes.fastest}>
            Guaranteed way to start your career
          </span>
        </div>
        <div className={classes.lest}>
          <p className={classes.lestLearning}>
            <i
              className="fa-solid fa-check"
              style={{
                color: "rgb(74,189,254)",
                fontSize: "17px",
                paddingRight: "5px",
              }}
              aria-hidden="true"></i>
            Guaranteed placement
          </p>
          <p className={classes.lestLearning}>
            <i
              className="fa-solid fa-check"
              style={{
                color: "rgb(74,189,254)",
                fontSize: "17px",
                paddingRight: "5px",
              }}
              aria-hidden="true"></i>
            Get 100% refund if not hired
          </p>
          <p className={classes.lestLearning}>
            <i
              className="fa-solid fa-check"
              style={{
                color: "rgb(74,189,254)",
                fontSize: "17px",
                paddingRight: "5px",
              }}
              aria-hidden="true"></i>
            Become job ready
          </p>
        </div>

        {loading && (
          <Grid gutter={{ base: 5, xs: "md", md: "xl", xl: 50 }}>
            {[1, 2, 3, 4].map(n => (
              <Grid.Col key={n} span={{ base: 12, md: 6, lg: 3 }}>
                <Skeleton height={340} radius="md" />
              </Grid.Col>
            ))}
          </Grid>
        )}

        {!loading && error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && bigCourses && (
          <div>
            <Grid gutter={{ base: 5, xs: "md", md: "xl", xl: 50 }}>
              {bigCourses.map(item => (
                <Grid.Col
                  style={{ marginBottom: "20px" }}
                  key={item.id}
                  span={{ base: 12, md: 6, lg: 3 }}>
                  <Link
                    to={URLS.viewBigCourses(item)}
                    style={{ textDecoration: "none" }}>
                    <div className={classes.container}>
                      <div>
                        <SafeImage
                          src={item.img}
                          alt={item.title}
                          width={"100%"}
                          height={"100%"}
                          loading="lazy"
                        />
                      </div>
                      <div style={{ margin: "5px 0px 5px 15px" }}>
                        <p className={classes.titleCourse}>{item.title}</p>
                        <p className={classes.hintCourses}>{item.hint}</p>
                        <p className={classes.description}>
                          <i
                            className="fa-solid fa-clock"
                            style={{ marginRight: "10px" }}
                            aria-hidden="true"></i>
                          {item.time} /months courses
                        </p>
                        <p className={classes.description}>
                          <i
                            className="fa-solid fa-money-bill"
                            style={{ marginRight: "10px" }}
                            aria-hidden="true"></i>
                          {item.price}
                        </p>
                        <p className={classes.description}>
                          <i
                            className="fa-solid fa-suitcase"
                            style={{ marginRight: "10px" }}
                            aria-hidden="true"></i>
                          {item.offer}
                        </p>
                      </div>
                      <div className={classes.app}>
                        <div style={{ fontSize: "13px" }}>
                          <p style={{ margin: "0px", color: "#6F6666" }}>
                            Application closes
                          </p>
                          <p
                            style={{
                              margin: "0px",
                              color: "#484848",
                              fontWeight: 600,
                            }}>
                            Rolling cohort
                          </p>
                        </div>
                        <div>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              backgroundColor: "#228be6",
                              color: "#ffffff",
                              padding: "8px 14px",
                              borderRadius: "4px",
                              fontWeight: 600,
                              fontSize: "14px",
                            }}>
                            Know more{" "}
                            <i
                              className="fa-solid fa-angle-right"
                              style={{
                                color: "aliceblue",
                                marginLeft: "5px",
                              }}
                              aria-hidden="true"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Grid.Col>
              ))}
            </Grid>
          </div>
        )}
      </div>
    </div>
  );
}
