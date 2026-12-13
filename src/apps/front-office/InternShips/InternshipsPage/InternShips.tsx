import { Container, Grid } from "@mantine/core";
import { Link } from "@mongez/react-router";
import { getInternships } from "apps/front-office/InternShips/services/internships.service";
import OpportunityFilter from "apps/front-office/design-system/components/OpportunityFilter/OpportunityFilter";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import {
  CardsSkeleton,
  EmptyState,
  ErrorState,
} from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useState } from "react";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import classes from "./InternShips.module.css";

export default function InternShips() {
  const [filterQuery, setFilterQuery] = useState("");
  const {
    data: internships,
    loading,
    error,
    refetch,
  } = useAsyncResource(
    signal => getInternships(filterQuery, signal),
    [filterQuery],
  );

  return (
    <Container>
      <Grid my="lg" mx={{ base: 0, sm: "sm" }}>
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <aside className={classes.filter} aria-label="Internship filters">
            <div>
              <div style={{ textAlign: "center" }}>
                <p className={classes.filterIcon}>
                  <i
                    className="fa-solid fa-filter"
                    style={{ color: "#008BDC", paddingRight: "4px" }}
                    aria-hidden="true"></i>
                  Filter
                </p>
              </div>
              <OpportunityFilter
                idPrefix="internship"
                onApplyFilter={setFilterQuery}
              />
            </div>
          </aside>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 8 }}>
          {loading && <CardsSkeleton count={4} />}

          {!loading && error && (
            <ErrorState message={error} onRetry={refetch} />
          )}

          {!loading && !error && (!internships || internships.length === 0) && (
            <EmptyState
              title="No matching internships found"
              description="Try adjusting your search keywords, location, or minimum salary."
              actionLabel="Reset filters"
              onAction={() => setFilterQuery("")}
            />
          )}

          {!loading &&
            !error &&
            internships &&
            internships.map(item => (
              <Link
                key={item.id}
                to={URLS.viewIntern(item)}
                className={classes.styleIntern}>
                <div>
                  <div className={classes.actively}>
                    <i
                      className="fa-solid fa-arrow-trend-up"
                      style={{ color: "#3ae" }}
                      aria-hidden="true"></i>
                    <p className={classes.active_hiring}>Actively hiring</p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}>
                    <div>
                      <p className={classes.hint}>{item.hint}</p>
                      <p className={classes.title}>{item.title}</p>
                    </div>
                    <div>
                      <SafeImage
                        src={item.img}
                        alt={item.title}
                        width={"50px"}
                        height={"50px"}
                        style={{ objectFit: "contain", flexShrink: 0 }}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={classes.country}>
                    <i
                      className="fa-solid fa-location-dot"
                      style={{ color: "#8A8A8A" }}
                      aria-hidden="true"></i>{" "}
                    {item.country}
                  </div>
                  <div className={classes.info}>
                    <div style={{ margin: "7px 7px 7px 0px" }}>
                      <p className={classes.start}>
                        <i
                          className="fa-regular fa-circle-play"
                          style={{
                            color: "#8A8A8A",
                            padding: "0px 4px 2px 0px",
                          }}
                          aria-hidden="true"></i>
                        START DATE
                      </p>
                      <p className={classes.immediately}>Immediately</p>
                    </div>
                    <div style={{ margin: "7px" }}>
                      <p className={classes.start}>
                        <i
                          className="fa-regular fa-calendar"
                          style={{
                            color: "#8A8A8A",
                            padding: "0px 4px 2px 0px",
                          }}
                          aria-hidden="true"></i>
                        DURATION
                      </p>
                      <p className={classes.immediately}>{item.time}</p>
                    </div>
                    <div style={{ margin: "7px" }}>
                      <p className={classes.start}>
                        <i
                          className="fa-solid fa-money-bill"
                          style={{
                            color: "#8A8A8A",
                            padding: "0px 4px 2px 0px",
                          }}
                          aria-hidden="true"></i>
                        SALARY
                      </p>
                      <p className={classes.immediately}>
                        ${item.salary} /month
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex" }}>
                    <p
                      style={{
                        margin: "5px 10px 5px 0px",
                        backgroundColor: "rgb(241,255,229)",
                        borderRadius: "6px",
                        padding: "4px 7px",
                        fontSize: "13px",
                        color: "rgb(19,128,13)",
                      }}>
                      <i
                        className="fa-regular fa-clock"
                        style={{
                          color: "#8A8A8A",
                          padding: "0px 4px 2px 0px",
                        }}
                        aria-hidden="true"></i>
                      {item.publication}
                    </p>
                    <p
                      style={{
                        margin: "5px 10px 5px 10px",
                        backgroundColor: "#eee",
                        borderRadius: "6px",
                        padding: "4px 7px",
                        fontSize: "13px",
                        color: "black",
                      }}>
                      Internship
                    </p>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#eee",
                      height: "1px",
                      margin: "10px 5px",
                    }}></div>
                </div>
                <div style={{ textAlign: "end", margin: "0px 5px" }}>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "2px",
                      padding: "5px 10px",
                      border: "1px solid #008BDC",
                      borderRadius: "6px",
                      color: "#008BDC",
                      fontWeight: 500,
                    }}>
                    View details
                  </span>
                </div>
              </Link>
            ))}
        </Grid.Col>
      </Grid>
    </Container>
  );
}
