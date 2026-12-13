import { Accordion, Container, Grid, Skeleton, Title } from "@mantine/core";
import { Link } from "@mongez/react-router";
import { getCourses } from "apps/front-office/Courses/services/courses.service";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import {
  EmptyState,
  ErrorState,
} from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import { Course } from "shared/types/models";
import classes from "./CategoryCourses.module.css";

type CategoryGroup = {
  id: string;
  label: string;
  matcher: (course: Course) => boolean;
};

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: "most-popular",
    label: "Most popular",
    matcher: () => true,
  },
  {
    id: "programming",
    label: "Programming",
    matcher: c => /web|python|c\+\+|android|programming/i.test(c.title),
  },
  {
    id: "business-management",
    label: "Business & Management",
    matcher: c => /marketing|excel|financial|management/i.test(c.title),
  },
  {
    id: "data-science",
    label: "Data Science",
    matcher: c => /data|machine learning/i.test(c.title),
  },
  {
    id: "web-mobile",
    label: "Web & App Development",
    matcher: c => /web|android/i.test(c.title),
  },
];

function CourseGridCard({ item }: { item: Course }) {
  return (
    <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
      <Link to={URLS.viewCourse(item)} className={classes.styleLink}>
        <div
          style={{
            boxShadow: "rgba(0, 0, 0, 0.08) 0px 4px 12px",
            borderRadius: "10px",
          }}>
          <div>
            <SafeImage
              className={classes.image}
              src={item.img}
              alt={item.title}
              width={"100%"}
              height={"100%"}
              loading="lazy"
            />
          </div>
          <div
            style={{
              margin: "1px 0px 8px 10px",
              display: "inline-block",
            }}>
            <p className={classes.time}>{item.time} weeks</p>
            <p className={classes.title}>{item.title}</p>
            <div>
              <span className={classes.rate}>
                <i
                  className="fa-solid fa-star"
                  style={{ color: "#FFD43B" }}
                  aria-hidden="true"></i>
                {item.rate}
              </span>
              <span className={classes.span}></span>
              <span className={classes.learn}>{item.student} Learners</span>
            </div>
          </div>
          <div className={classes.linkMore}>
            <p className={classes.knowMore}>
              Know more{" "}
              <i className="fa-solid fa-angle-right" aria-hidden="true"></i>
            </p>
          </div>
        </div>
      </Link>
    </Grid.Col>
  );
}

export default function CategoryCourses() {
  const {
    data: courses,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getCourses(signal), []);

  return (
    <Container size="lg" className={classes.wrapper}>
      <Title ta="center" className={classes.titleCategory}>
        Categories Courses
      </Title>

      {loading && <Skeleton height={260} radius="md" />}

      {!loading && error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && (
        <Accordion variant="separated" defaultValue="most-popular">
          {CATEGORY_GROUPS.map(group => {
            const matchedCourses = (courses ?? []).filter(group.matcher);
            return (
              <Accordion.Item
                key={group.id}
                className={classes.item}
                value={group.id}>
                <Accordion.Control
                  styles={{ label: { fontWeight: "600" } }}
                  className={classes.category}>
                  {group.label}
                </Accordion.Control>
                <Accordion.Panel>
                  {matchedCourses.length === 0 ? (
                    <EmptyState
                      title="No courses in this category yet"
                      description="Explore other categories to discover certified trainings."
                    />
                  ) : (
                    <Grid>
                      {matchedCourses.map(item => (
                        <CourseGridCard key={item.id} item={item} />
                      ))}
                    </Grid>
                  )}
                </Accordion.Panel>
              </Accordion.Item>
            );
          })}
        </Accordion>
      )}
    </Container>
  );
}
