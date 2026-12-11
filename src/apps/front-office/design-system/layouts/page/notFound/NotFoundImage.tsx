import {
  Button,
  Container,
  Image,
  SimpleGrid,
  Text,
  Title,
} from "@mantine/core";
import { navigateTo } from "@mongez/react-router";
import URLS from "apps/front-office/utils/urls";
import classes from "./NotFoundImage.module.css";

export function NotFoundImage() {
  return (
    <Container className={classes.root}>
      <SimpleGrid spacing={{ base: 40, sm: 80 }} cols={{ base: 1, sm: 2 }}>
        <Image
          src="https://ui.mantine.dev/_next/static/media/image.11cd6c19.svg"
          alt="Page not found illustration"
          className={classes.mobileImage}
        />
        <div>
          <Title className={classes.title}>Something is not right...</Title>
          <Text c="dimmed" size="lg">
            Page you are trying to open does not exist. You may have mistyped
            the address, or the page has been moved to another URL. If you think
            this is an error contact support.
          </Text>
          <Button
            onClick={() => navigateTo(URLS.home)}
            variant="outline"
            size="md"
            mt="xl"
            className={classes.control}>
            Get back to home page
          </Button>
        </div>
        <Image
          src="https://ui.mantine.dev/_next/static/media/image.11cd6c19.svg"
          alt="Page not found illustration"
          className={classes.desktopImage}
        />
      </SimpleGrid>
    </Container>
  );
}

export default NotFoundImage;
