import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { Button, Skeleton, Text } from "@mantine/core";
import { Link } from "@mongez/react-router";
import { getInternships } from "apps/front-office/InternShips/services/internships.service";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import {
  EmptyState,
  ErrorState,
} from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useMemo, useState } from "react";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import { getCategories } from "shared/services/taxonomy.service";
import { vars } from "../theme";
import classes from "./LestInternship.module.css";

export default function LestInternship() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const {
    data: allInternships,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getInternships(undefined, signal), []);

  const { data: categories } = useAsyncResource(
    signal => getCategories(signal),
    [],
  );

  const categoryOptions = useMemo(
    () => ["All", ...(categories ?? [])],
    [categories],
  );

  const filteredInternships = useMemo(() => {
    const list = allInternships ?? [];
    if (activeCategory === "All") return list;
    return list.filter(ele => ele.category === activeCategory);
  }, [allInternships, activeCategory]);

  return (
    <section className={classes.up} aria-label="Latest internships">
      <p className={classes.titleInternship}>
        Latest internships on Internships
      </p>
      <div className={classes.categories}>
        <p style={{ margin: "9px 5px", fontSize: "18px", fontWeight: 400 }}>
          POPULAR CATEGORIES:
        </p>
        {categoryOptions.map(item => (
          <Button
            key={item}
            styles={{
              label: {
                overflow: "inherit",
              },
            }}
            color="rgb(93,93,93)"
            variant={item === activeCategory ? "gradient" : "outline"}
            onClick={() => setActiveCategory(item)}
            className={classes.category}
            style={{
              borderColor: `${item === activeCategory ? vars.colors.blue[9] : ""}`,
            }}>
            {item}
          </Button>
        ))}
      </div>

      {loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            margin: "20px 10px",
          }}>
          <Skeleton height={260} radius="md" />
          <Skeleton height={260} radius="md" />
          <Skeleton height={260} radius="md" />
        </div>
      )}

      {!loading && error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && filteredInternships.length === 0 && (
        <EmptyState
          title="No internships in this category"
          description="Try choosing another category or view all available internships."
          actionLabel="Show all internships"
          onAction={() => setActiveCategory("All")}
        />
      )}

      {!loading && !error && filteredInternships.length > 0 && (
        <Carousel
          containScroll={"keepSnaps"}
          style={{ margin: "10px" }}
          slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}
          slideGap={{ base: 12, sm: 16, md: 20 }}
          align="start"
          controlSize={40}
          controlsOffset="xs">
          {filteredInternships.map(intern => (
            <Carousel.Slide key={intern.id} className={classes.slide}>
              <div className={classes.card}>
                <Link to={URLS.viewIntern(intern)} className={classes.linkCard}>
                  <div className={classes.actively}>
                    <i
                      className="fa-solid fa-arrow-trend-up"
                      style={{ color: "#3ae" }}
                      aria-hidden="true"></i>
                    <p className={classes.active_hiring}>Actively hiring</p>
                  </div>
                  <div className={classes.cardCourses}>
                    <span className={classes.headingCard}>
                      <p style={{ margin: "0px", color: "black" }}>
                        {intern.title}
                      </p>
                      <Text m={0} c="rgb(0 0 0 / 57%)">
                        {intern.hint}
                      </Text>
                    </span>
                    <div>
                      <SafeImage
                        src={intern.img}
                        alt={intern.title}
                        width="50px"
                        height="50px"
                        style={{ objectFit: "contain", flexShrink: 0 }}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div>
                    <ul
                      style={{
                        margin: "16px 0px 0px",
                        listStyle: "none",
                        textAlign: "start",
                        padding: "0px",
                        color: "rgb(0 0 0 / 74%)",
                        fontSize: "14px",
                      }}>
                      <li>
                        <i
                          className="fa-solid fa-location-dot"
                          style={{ padding: "5px 5px 10px 0px" }}
                          aria-hidden="true"></i>
                        {intern.country}
                      </li>
                      <li>
                        <i
                          className="fa-solid fa-dollar-sign"
                          style={{ padding: "5px 5px 5px 0px" }}
                          aria-hidden="true"></i>
                        ${intern.salary} /Month
                      </li>
                      <li>
                        <i
                          className="fa-regular fa-calendar"
                          style={{ padding: "5px 5px 5px 0px" }}
                          aria-hidden="true"></i>
                        {intern.time}
                      </li>
                    </ul>
                    <div className={classes.linkVeiw}>
                      <span
                        style={{
                          margin: "0px 0px 8px",
                          color: "#008bdc",
                        }}>
                        View details
                      </span>
                      <i
                        className="fa-solid fa-chevron-right"
                        aria-hidden="true"></i>
                    </div>
                  </div>
                </Link>
              </div>
            </Carousel.Slide>
          ))}
          <Carousel.Slide className={classes.slide}>
            <div className={classes.styleSlide}>
              <Link className={classes.linkCard} to={URLS.internships}>
                <div className={classes.moreInternships}>
                  <div>
                    <h2
                      style={{
                        fontSize: "25px",
                        textAlign: "start",
                        margin: "0px",
                        color: "black",
                      }}>
                      Unlock your true potential
                    </h2>
                    <p
                      style={{
                        fontSize: "17px",
                        textAlign: "start",
                        marginTop: "0px",
                        color: "rgb(0 0 0 / 83%)",
                      }}>
                      Explore more than 15,000+ internships
                    </p>
                  </div>

                  <div className={classes.moreLink}>
                    <span
                      style={{
                        color: "#008bdc",
                        marginBottom: "21px",
                      }}>
                      View internships
                    </span>
                    <i
                      className="fa-solid fa-chevron-right"
                      aria-hidden="true"></i>
                  </div>
                </div>
              </Link>
            </div>
          </Carousel.Slide>
        </Carousel>
      )}
    </section>
  );
}
