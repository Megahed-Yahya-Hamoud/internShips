import { Center, Loader } from "@mantine/core";

/**
 * Progress bar / fallback indicator used while lazy-loading route modules and pages.
 */
export default function ProgressBar() {
  return (
    <Center py="xl" mih={200} role="status" aria-label="Loading page">
      <Loader color="blue" size="md" />
    </Center>
  );
}
