import { UnstyledButton, rem } from "@mantine/core";
import { Spotlight, SpotlightActionData, spotlight } from "@mantine/spotlight";
import "@mantine/spotlight/styles.css";
import { navigateTo } from "@mongez/react-router";
import {
  IconBriefcase,
  IconDashboard,
  IconFileText,
  IconHome,
  IconSearch,
} from "@tabler/icons-react";
import URLS from "apps/front-office/utils/urls";

const actions: SpotlightActionData[] = [
  {
    id: "home",
    label: "Home",
    description: "Go to home page",
    onClick: () => navigateTo(URLS.home),
    leftSection: (
      <IconHome style={{ width: rem(24), height: rem(24) }} stroke={1.5} />
    ),
  },
  {
    id: "internships",
    label: "Internships",
    description: "Browse available internships",
    onClick: () => navigateTo(URLS.internships),
    leftSection: (
      <IconDashboard style={{ width: rem(24), height: rem(24) }} stroke={1.5} />
    ),
  },
  {
    id: "jobs",
    label: "Jobs",
    description: "Browse fresher and full-time jobs",
    onClick: () => navigateTo(URLS.jobs),
    leftSection: (
      <IconBriefcase style={{ width: rem(24), height: rem(24) }} stroke={1.5} />
    ),
  },
  {
    id: "courses",
    label: "Courses",
    description: "Explore certification and placement courses",
    onClick: () => navigateTo(URLS.courses),
    leftSection: (
      <IconFileText style={{ width: rem(24), height: rem(24) }} stroke={1.5} />
    ),
  },
];

export default function Search() {
  return (
    <>
      <UnstyledButton
        type="button"
        onClick={spotlight.open}
        aria-label="Open quick search"
        style={{
          fontSize: "16px",
          color: "#484848",
          display: "flex",
          gap: "6px",
          alignItems: "center",
          padding: "6px 10px",
          borderRadius: "6px",
        }}>
        <IconSearch size={16} stroke={1.8} aria-hidden="true" />
        <span>Search</span>
      </UnstyledButton>
      <Spotlight
        actions={actions}
        nothingFound="Nothing found..."
        highlightQuery
        searchProps={{
          leftSection: (
            <IconSearch
              style={{ width: rem(20), height: rem(20) }}
              stroke={1.5}
            />
          ),
          placeholder: "Search pages (Home, Internships, Jobs, Courses)...",
        }}
      />
    </>
  );
}
