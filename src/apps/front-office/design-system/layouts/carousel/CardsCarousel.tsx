import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { Skeleton } from "@mantine/core";
import { Link } from "@mongez/react-router";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import { ErrorState } from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import { getTrending } from "apps/front-office/home/services/home-service";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import classes from "./CardsCarousel.module.css";

export function CardsCarousel() {
  const {
    data: trending,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getTrending(signal), []);

  return (
    <section aria-label="Trending on internships">
      <p className={classes.trending}>
        Trending on internships{" "}
        <i
          className="fa-solid fa-fire"
          style={{ color: "#f62" }}
          aria-hidden="true"></i>
      </p>

      {loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            margin: "10px 24px",
          }}>
          <Skeleton height={240} radius="md" />
          <Skeleton height={240} radius="md" />
          <Skeleton height={240} radius="md" />
        </div>
      )}

      {!loading && error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && trending && trending.length > 0 && (
        <Carousel
          style={{ margin: "10px" }}
          slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}
          slideGap={{ base: 12, sm: 16, md: 20 }}
          loop
          dragFree
          align="start"
          controlSize={40}>
          {trending.map(item => (
            <Carousel.Slide key={item.id}>
              <Link to={item.link}>
                <SafeImage
                  src={item.img}
                  alt={`Trending highlight ${item.id}`}
                  className={classes.itemTrending}
                  loading="lazy"
                />
              </Link>
            </Carousel.Slide>
          ))}
        </Carousel>
      )}
    </section>
  );
}
