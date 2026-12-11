import {
  Autocomplete,
  Box,
  Burger,
  Divider,
  Drawer,
  Group,
  Image,
  ScrollArea,
  rem,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Link, currentRoute, navigateTo } from "@mongez/react-router";
import { IconSearch } from "@tabler/icons-react";
import { useAuth } from "apps/front-office/account/atoms/auth-atom";
import { UserInfoMob } from "apps/front-office/design-system/layouts/UserInfoMobile/UserInfoMob";
import { UserInfo } from "apps/front-office/design-system/layouts/userInfo/UserInfo";
import URLS from "apps/front-office/utils/urls";
import Search from "../search/Search";
import classes from "./StyleHeader.module.css";

const NAV_LINKS = [
  { id: 1, link: URLS.home, label: "Home" },
  { id: 2, link: URLS.internships, label: "Internships" },
  { id: 3, link: URLS.jobs, label: "Jobs" },
  { id: 4, link: URLS.courses, label: "Courses" },
];

const SEARCH_ROUTES: Record<string, string> = {
  home: URLS.home,
  internships: URLS.internships,
  jobs: URLS.jobs,
  courses: URLS.courses,
  "placement courses": URLS.bigCourses,
};

export default function Header() {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const { isAuthenticated } = useAuth();

  const route = currentRoute() || window.location.pathname;

  const isLinkActive = (linkPath: string) => {
    if (linkPath === URLS.home) {
      return route === URLS.home;
    }
    return route.startsWith(linkPath);
  };

  const handleMobileSearchSubmit = (value: string) => {
    const target = SEARCH_ROUTES[value.trim().toLowerCase()];
    if (target) {
      navigateTo(target);
      closeDrawer();
    }
  };

  const items = NAV_LINKS.map(link => (
    <Link
      key={link.id}
      to={link.link}
      onClick={closeDrawer}
      className={classes.link}
      data-active={isLinkActive(link.link) || undefined}>
      {link.label}
    </Link>
  ));

  return (
    <Box pb={0}>
      <header className={classes.header}>
        <Group justify="space-between" h="100%">
          <Box className={classes.boxLogo}>
            <Link to={URLS.home} aria-label="Internships Home">
              <Image
                alt="Internships logo"
                radius="xl"
                h={{ base: 56, sm: 70, md: 80 }}
                w={{ base: 165, sm: 215, md: 250 }}
                fit="contain"
                pr={{ base: 8, sm: 20 }}
                pt={6}
                src="https://i.pinimg.com/originals/e5/0c/c5/e50cc50a7e5e24960caa6dbbd244de8c.png"
              />
            </Link>
            <Group
              component="nav"
              aria-label="Primary navigation"
              h="100%"
              gap={10}
              visibleFrom="lg">
              {items}
            </Group>
          </Box>

          <Group visibleFrom="lg">
            {isAuthenticated ? (
              <UserInfo />
            ) : (
              <>
                <Search />
                <Link className={classes.login} to={URLS.auth.login}>
                  Log in
                </Link>
                <Link className={classes.register} to={URLS.auth.register}>
                  Register
                </Link>
              </>
            )}
          </Group>

          <Burger
            opened={drawerOpened}
            onClick={toggleDrawer}
            hiddenFrom="lg"
            aria-label="Toggle navigation menu"
          />
        </Group>
      </header>

      <Drawer
        opened={drawerOpened}
        onClose={closeDrawer}
        size="100%"
        padding="md"
        title="Navigation"
        hiddenFrom="lg"
        zIndex={1000000}>
        <ScrollArea h={`calc(100vh - ${rem(80)})`} mx="-md">
          <Divider my="sm" />
          <nav aria-label="Mobile navigation">{items}</nav>
          <Autocomplete
            style={{ margin: "10px" }}
            className={classes.search}
            placeholder="Jump to page (Internships, Jobs, Courses)"
            aria-label="Quick page search"
            leftSection={
              <IconSearch
                style={{ width: rem(16), height: rem(16) }}
                stroke={1.5}
              />
            }
            data={["Internships", "Courses", "Jobs", "Placement courses"]}
            onOptionSubmit={handleMobileSearchSubmit}
          />
          <Divider my="sm" />

          <Group justify="center" grow pb="xl" px="md">
            {isAuthenticated ? (
              <UserInfoMob onNavigate={closeDrawer} />
            ) : (
              <>
                <Link
                  className={classes.login}
                  to={URLS.auth.login}
                  onClick={closeDrawer}>
                  Log in
                </Link>
                <Link
                  className={classes.register}
                  to={URLS.auth.register}
                  onClick={closeDrawer}>
                  Register
                </Link>
              </>
            )}
          </Group>
        </ScrollArea>
      </Drawer>
    </Box>
  );
}
