import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { Avatar, Group, Paper, Text } from "@mantine/core";
import classes from "./CaroselComment.module.css";

type StudentReview = {
  id: number;
  name: string;
  avatar: string;
  timeAgo: string;
  rating: number;
  comment: string;
};

const STUDENT_REVIEWS: StudentReview[] = [
  {
    id: 1,
    name: "Max Walker",
    avatar:
      "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/umang_gupta.png",
    timeAgo: "10 minutes ago",
    rating: 4.5,
    comment:
      "Well-structured modules and practical assignments helped me build confidence and complete real-world projects step by step.",
  },
  {
    id: 2,
    name: "Jon Hart",
    avatar:
      "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/udrasht.png",
    timeAgo: "10 minutes ago",
    rating: 4.0,
    comment:
      "Clear video explanations and responsive mentor Q&A made difficult concepts easy to grasp even without prior experience.",
  },
  {
    id: 3,
    name: "Jacob Warnhalter",
    avatar:
      "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/akhilesh.png",
    timeAgo: "10 minutes ago",
    rating: 4.5,
    comment:
      "The final project gave me a strong portfolio piece that I discussed directly during my first technical internship interview.",
  },
  {
    id: 4,
    name: "Daniy Alba",
    avatar:
      "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/prince_anuragi.png",
    timeAgo: "15 minutes ago",
    rating: 4.0,
    comment:
      "Flexible pacing allowed me to balance university classes while completing every quiz and coding exercise on time.",
  },
  {
    id: 5,
    name: "Rose Arnold",
    avatar:
      "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/yavnika.png",
    timeAgo: "20 minutes ago",
    rating: 4.5,
    comment:
      "Placement prep guidance and resume tips were super actionable and helped me apply to curated internships with confidence.",
  },
  {
    id: 6,
    name: "Mikel Daniy",
    avatar:
      "https://trainings.internshala.com/cached_uploads/machine-learning/signup_page_media/feedback_givers_images/adarsh.png",
    timeAgo: "30 minutes ago",
    rating: 4.0,
    comment:
      "Hands-on exercises reinforced every topic immediately after each lesson. Great value for students starting out.",
  },
];

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <Text display={"flex"} style={{ color: "#FF8C00", gap: "4px" }}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <i key={`f-${i}`} className="fa-solid fa-star" aria-hidden="true"></i>
      ))}
      {hasHalf && (
        <i className="fa-solid fa-star-half-stroke" aria-hidden="true"></i>
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <i key={`e-${i}`} className="fa-regular fa-star" aria-hidden="true"></i>
      ))}
    </Text>
  );
}

export default function CaroselComment() {
  return (
    <div className={classes.up}>
      <Carousel
        mt={20}
        height={300}
        slideSize={{ base: "100%", sm: "50%", md: "33.333333%" }}
        slideGap={{ base: 0, sm: "md" }}
        loop
        controlsOffset="xs"
        controlSize={40}
        align="start">
        {STUDENT_REVIEWS.map(review => (
          <Carousel.Slide key={review.id}>
            <Paper withBorder radius="md" className={classes.comment}>
              <Group>
                <Avatar src={review.avatar} alt={review.name} radius="xl" />
                <div>
                  <Text fz="sm" fw={600}>
                    {review.name}
                  </Text>
                  <Text fz="xs" c="dimmed">
                    {review.timeAgo}
                  </Text>
                </div>
              </Group>
              <div className={classes.body}>
                <Text className={classes.content} size="sm" c="dimmed">
                  {review.comment}
                </Text>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "end",
                    alignItems: "baseline",
                    marginBottom: "0px",
                  }}>
                  <Text fw={500} fz={18} mr={8} mt={10} mb={0}>
                    {review.rating.toFixed(1)}
                  </Text>
                  <RatingStars rating={review.rating} />
                </div>
              </div>
            </Paper>
          </Carousel.Slide>
        ))}
      </Carousel>
    </div>
  );
}
