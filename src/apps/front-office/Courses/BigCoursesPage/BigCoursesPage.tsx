import { Box, Button, Container, Divider, Grid, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { navigateTo } from "@mongez/react-router";
import { getBigCourseById } from "apps/front-office/Courses/services/courses.service";
import { useAuth } from "apps/front-office/account/atoms/auth-atom";
import CompaniesMarquee from "apps/front-office/design-system/components/CompaniesMarquee/CompaniesMarquee";
import SafeImage from "apps/front-office/design-system/components/SafeImage/SafeImage";
import {
  DetailSkeleton,
  ErrorState,
} from "apps/front-office/design-system/components/StateFeedback/StateFeedback";
import URLS from "apps/front-office/utils/urls";
import { useAsyncResource } from "shared/hooks/useAsyncResource";
import classes from "./BigCoursesPage.module.css";
import Acordion from "./component/Acordion";

export default function BigCoursesPage({ params }: any) {
  const id = params?.id;
  const { isAuthenticated } = useAuth();

  const {
    data: bigCourse,
    loading,
    error,
    refetch,
  } = useAsyncResource(signal => getBigCourseById(id, signal), [id]);

  function submitBigCourses() {
    if (isAuthenticated) {
      notifications.show({
        message: "Application submitted successfully!",
        color: "green",
      });
    } else {
      notifications.show({
        message: "Please create an account or log in to apply.",
        color: "blue",
      });
      navigateTo(URLS.auth.register);
    }
  }

  if (loading) {
    return (
      <Container my={25}>
        <DetailSkeleton />
      </Container>
    );
  }

  if (error || !bigCourse) {
    return (
      <Container my={25}>
        <ErrorState
          message={error || "Placement course details could not be loaded."}
          onRetry={refetch}
        />
      </Container>
    );
  }

  return (
    <div>
      <Box bg={`${bigCourse.backGroundColor || "#1e366b"}`}>
        <div className={classes.containerHeader}>
          <Box className={classes.boxTitle}>
            <Text className={classes.placement}>
              Placement Guarantee Course{" "}
              <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
            </Text>
            <Text className={classes.titleCourses}>
              <span className={classes.nameCourse}>{bigCourse.title}</span>{" "}
              <span style={{ color: "white" }}>
                Course with Guaranteed Placement
              </span>
            </Text>
            <Text fz={25} my={10} fw={600} c={"white"}>
              Get confirmed $15,000 total stipend
            </Text>
          </Box>

          <Box>
            <SafeImage
              src={bigCourse.img2 || bigCourse.img}
              alt={bigCourse.title}
              className={classes.styleImage2}
            />
          </Box>
        </div>
      </Box>

      <div>
        <Container
          className={classes.containerState}
          bg={"white"}
          mt={-20}
          size={"lg"}>
          <Grid>
            <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
              <div className={classes.styleToState}>
                <Box className={classes.iconEle}>
                  <i
                    className="fa-regular fa-clock"
                    style={{ color: "#467CBB" }}
                    aria-hidden="true"></i>
                </Box>
                <Box>
                  <Text c={"#484848"}>ONLINE</Text>
                  <Text c={"#484848"}>{bigCourse.time} months</Text>
                </Box>
              </div>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
              <div className={classes.styleToState}>
                <Box className={classes.iconEle}>
                  <i
                    className="fa-regular fa-calendar"
                    style={{ color: "#467CBB" }}
                    aria-hidden="true"></i>
                </Box>
                <Box>
                  <Text c={"#484848"}>ADMISSION CLOSES</Text>
                  <Text c={"#484848"}>
                    Today <span className={classes.valid}>Limited seats</span>
                  </Text>
                </Box>
              </div>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
              <div className={classes.styleToState}>
                <Box className={classes.iconEle}>
                  <i
                    className="fa-regular fa-clock"
                    style={{ color: "#467CBB" }}
                    aria-hidden="true"></i>
                </Box>
                <Box>
                  <Text c={"#484848"}>GUARANTEE</Text>
                  <Text c={"#484848"}>100% refund if not hired</Text>
                </Box>
              </div>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
              <div className={classes.buttonApply}>
                <Button
                  styles={{
                    label: {
                      overflow: "inherit",
                    },
                  }}
                  onClick={submitBigCourses}
                  fz={20}
                  px={15}
                  py={13}>
                  Apply Now
                </Button>
                <Text my={10} c={"#484848"}>
                  <span
                    style={{
                      color: "black",
                      fontSize: "23px",
                      fontWeight: 700,
                    }}>
                    $150
                  </span>{" "}
                  <del>$170</del>{" "}
                  <span className={classes.valid}>Valid for today</span>
                </Text>
              </div>
            </Grid.Col>
          </Grid>
        </Container>
      </div>

      <Container size={"lg"}>
        <Text style={{ textAlign: "center" }} fz={30} fw={700}>
          Top companies hiring on Internships
        </Text>
        <CompaniesMarquee
          speed={200}
          gradient={false}
          containerClassName={classes.back}
          wrapperClassName={classes.up}
          trackClassName={classes.image}
        />
      </Container>

      <Container my={50} size={"xl"}>
        <div className={classes.styleState}>
          <Grid>
            <Grid.Col
              className={classes.stateOne}
              px={10}
              span={{ base: 12, md: 6, lg: 3 }}>
              <div>
                <Text fw={700} fz={30} c={"rgb(67,82,181)"}>
                  1,08,779
                </Text>
                <Text c={"rgb(51,51,51)"} fw={600}>
                  {bigCourse.title} internships
                </Text>
              </div>
            </Grid.Col>
            <Grid.Col
              className={classes.stateTwo}
              px={10}
              span={{ base: 12, md: 6, lg: 3 }}>
              <div>
                <Text fw={700} fz={30} c={"rgb(67,82,181)"}>
                  $10,000 /month
                </Text>
                <Text c={"rgb(51,51,51)"} fw={600}>
                  Highest stipend offered
                </Text>
              </div>
            </Grid.Col>

            <Grid.Col
              className={classes.stateThree}
              px={10}
              span={{ base: 12, md: 6, lg: 3 }}>
              <div>
                <Text fw={700} fz={30} c={"rgb(67,82,181)"}>
                  34,062
                </Text>
                <Text c={"rgb(51,51,51)"} fw={600}>
                  Internships with PPO
                </Text>
              </div>
            </Grid.Col>

            <Grid.Col
              className={classes.stateFour}
              px={10}
              span={{ base: 12, md: 6, lg: 3 }}>
              <div>
                <Text fw={700} fz={30} c={"rgb(67,82,181)"}>
                  $6000 USD
                </Text>
                <Text c={"rgb(51,51,51)"} fw={600}>
                  Highest salary offered post internship
                </Text>
              </div>
            </Grid.Col>
          </Grid>
        </div>
      </Container>

      <Container size={"xl"} my={50}>
        <Text fz={30} fw={700} mt={30} mb={25}>
          How will you get guaranteed placement?
        </Text>
        <div className={classes.containerGuaranteed}>
          <Box>
            <Text fw={700} fz={25}>
              Go from{" "}
              <span style={{ color: "rgb(45,129,248)" }}>
                beginner to pro in {bigCourse.time} months
              </span>
            </Text>
            <Text fz={17} c={"rgb(72,72,72)"} mr={10}>
              With a curriculum designed and taught by industry experts, you
              will get the skills and mentorship for guaranteed success.
            </Text>
            <div className={classes.cards}>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-regular fa-circle-play"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                      boxShadow: "3px 1px 8px 0px rgb(0 106 235 / 28%)",
                      borderRadius: "15px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>On-demand classes</Text>
              </Box>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-regular fa-circle-question"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                      boxShadow: "3px 1px 8px 0px rgb(0 106 235 / 28%)",
                      borderRadius: "15px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>Live doubt clearing sessions</Text>
              </Box>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-regular fa-file-lines"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                      boxShadow: "3px 1px 8px 0px rgb(0 106 235 / 28%)",
                      borderRadius: "15px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>Industry-level projects</Text>
              </Box>
            </div>
          </Box>
          <Box>
            <SafeImage
              src="https://trainings.internshala.com/uploads/jos_common/guaranteed_placement/banner/1920/banner-1.gif"
              alt="Guaranteed placement learning illustration"
              className={classes.imageGrduation}
              loading="lazy"
            />
          </Box>
        </div>
      </Container>

      <Container size={"xl"} my={50}>
        <div className={classes.containerGuaranteed}>
          <Box>
            <SafeImage
              src="https://trainings.internshala.com/uploads/jos_common/guaranteed_placement/banner/1920/banner-2.gif"
              alt="Placement readiness coaching illustration"
              className={classes.imageGrduation}
              loading="lazy"
            />
          </Box>
          <Box ml={0}>
            <Text fw={700} fz={25}>
              Become{" "}
              <span style={{ color: "rgb(45,129,248)" }}>placement-ready</span>
            </Text>
            <Text fz={17} c={"rgb(72,72,72)"} mr={10}>
              Prepare to ace your placements with our career coaches, having 10+
              years of experience. Say goodbye to placement anxiety!
            </Text>
            <div className={classes.cards}>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-solid fa-brain"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>Soft skills training</Text>
              </Box>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-regular fa-file-lines"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>Cover letter &amp; resume preparation</Text>
              </Box>
              <Box className={classes.styleCard}>
                <Text>
                  <i
                    className="fa-solid fa-video"
                    style={{
                      color: "rgb(74,129,196)",
                      fontSize: "28px",
                    }}
                    aria-hidden="true"></i>
                </Text>
                <Text fz={18}>Mock interview practice</Text>
              </Box>
            </div>
          </Box>
        </div>
      </Container>

      <Container size={"xl"} my={50}>
        <Text fz={30} fw={700} mt={30} mb={25}>
          Top career options in Internships
        </Text>
        <Grid>
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Box className={classes.topCareer} px={15} py={20}>
              <SafeImage
                src="https://trainings.internshala.com/cached_uploads/full-stack-web-development-specialization-v2/full-stack-developer.png"
                alt="Full Stack Developer"
                width={"40%"}
                height={"40%"}
                loading="lazy"
              />
              <Text my={4} fz={18} fw={600} c={"rgb(51,51,51)"}>
                Full Stack Developer
              </Text>
              <Text c={"rgb(57,51,64)"}>
                Be a jack of all trades and create an entire website by yourself
                or manage teams who do!
              </Text>
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Box className={classes.topCareer} px={15} py={20}>
              <SafeImage
                src="https://trainings.internshala.com/cached_uploads/full-stack-web-development-specialization-v2/sde.png"
                alt="Software Development Engineer"
                width={"40%"}
                height={"40%"}
                loading="lazy"
              />
              <Text my={3} fz={18} fw={600} c={"rgb(51,51,51)"}>
                Software Development <br /> Engineer
              </Text>

              <Text c={"rgb(57,51,64)"}>
                Design, develop, and maintain software solutions.
              </Text>
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Box className={classes.topCareer} px={15} py={20}>
              <SafeImage
                src="https://trainings.internshala.com/cached_uploads/full-stack-web-development-specialization-v2/frontend-developer.png"
                alt="Front-end Developer"
                width={"40%"}
                height={"40%"}
                loading="lazy"
              />
              <Text my={4} fz={18} fw={600} c={"rgb(51,51,51)"}>
                Front-end Developer
              </Text>
              <Text c={"rgb(57,51,64)"}>
                Develop all the visual elements of a website that you see and
                interact with (like this page!).
              </Text>
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <Box className={classes.topCareer} px={15} py={20}>
              <SafeImage
                src="https://trainings.internshala.com/cached_uploads/full-stack-web-development-specialization-v2/backend-developer.png"
                alt="Back-end Developer"
                width={"40%"}
                height={"40%"}
                loading="lazy"
              />
              <Text my={4} fz={18} fw={600} c={"rgb(51,51,51)"}>
                Back-end Developer
              </Text>
              <Text c={"rgb(57,51,64)"}>
                Manage the behind-the-scenes of a website. Keep the website
                running efficiently by managing servers!
              </Text>
            </Box>
          </Grid.Col>
        </Grid>
      </Container>

      <Container size={"lg"} my={50}>
        <Text ta="center" fz={30} fw={700} mt={30} mb={25}>
          {bigCourse.title} Placement Guarantee Course Details
        </Text>
        <Grid>
          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Box className={classes.iconEle}>
                <i
                  className="fa-regular fa-circle-play"
                  style={{ color: "#467CBB" }}
                  aria-hidden="true"></i>
              </Box>
              <Text fz={19} c={"rgb(51,51,51)"} fw={500}>
                500 hours of learning
              </Text>
            </div>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Box className={classes.iconEle}>
                <i
                  className="fa-solid fa-list-check"
                  style={{ color: "#467CBB" }}
                  aria-hidden="true"></i>
              </Box>
              <Text fz={19} c={"rgb(51,51,51)"} fw={500}>
                9 courses
              </Text>
            </div>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Box className={classes.iconEle}>
                <i
                  className="fa-solid fa-suitcase"
                  style={{ color: "#467CBB" }}
                  aria-hidden="true"></i>
              </Box>
              <Text fz={19} c={"rgb(51,51,51)"} fw={500}>
                5 Projects
              </Text>
            </div>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6, lg: 3 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Box className={classes.iconEle}>
                <i
                  className="fa-regular fa-file-lines"
                  style={{ color: "#467CBB" }}
                  aria-hidden="true"></i>
              </Box>
              <Text fz={19} c={"rgb(51,51,51)"} fw={500}>
                15 assignments
              </Text>
            </div>
          </Grid.Col>
        </Grid>
      </Container>
      <Divider my={"sm"} mx={100} />
      <Container size={"xl"} my={50}>
        <Text ta="center" fz={30} fw={700} mt={30} mb={25}>
          FAQs
        </Text>
        <Acordion />
      </Container>
    </div>
  );
}
