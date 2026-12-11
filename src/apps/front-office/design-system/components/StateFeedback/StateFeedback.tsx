import {
  Alert,
  Button,
  Card,
  Group,
  Skeleton,
  Stack,
  Text,
} from "@mantine/core";
import { IconAlertCircle, IconInbox, IconRefresh } from "@tabler/icons-react";

export function CardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <Stack gap="md">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} shadow="xs" padding="lg" radius="md" withBorder>
          <Skeleton height={18} width="30%" mb="sm" />
          <Skeleton height={22} width="65%" mb="xs" />
          <Skeleton height={16} width="45%" mb="md" />
          <Group gap="md">
            <Skeleton height={14} width={90} />
            <Skeleton height={14} width={90} />
            <Skeleton height={14} width={90} />
          </Group>
        </Card>
      ))}
    </Stack>
  );
}

export function DetailSkeleton() {
  return (
    <Card shadow="xs" padding="xl" radius="md" withBorder my="lg">
      <Skeleton height={28} width="55%" mb="sm" />
      <Skeleton height={18} width="35%" mb="lg" />
      <Group gap="lg" mb="xl">
        <Skeleton height={36} width={110} />
        <Skeleton height={36} width={110} />
        <Skeleton height={36} width={110} />
      </Group>
      <Skeleton height={16} mb="xs" />
      <Skeleton height={16} mb="xs" />
      <Skeleton height={16} width="80%" mb="lg" />
      <Skeleton height={42} width={140} />
    </Card>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <Alert
      icon={<IconAlertCircle size={18} />}
      title="Unable to load content"
      color="red"
      variant="light"
      my="md">
      <Stack gap="xs" align="flex-start">
        <Text size="sm">{message}</Text>
        {onRetry && (
          <Button
            size="xs"
            variant="light"
            color="red"
            leftSection={<IconRefresh size={14} />}
            onClick={onRetry}>
            Try again
          </Button>
        )}
      </Stack>
    </Alert>
  );
}

export function EmptyState({
  title = "No results found",
  description = "Try adjusting or clearing your filters to see more opportunities.",
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Card withBorder radius="md" p="xl" ta="center" my="md">
      <Stack align="center" gap="xs">
        <IconInbox size={36} color="#8a8a8a" stroke={1.5} />
        <Text fw={600} size="lg">
          {title}
        </Text>
        <Text size="sm" c="dimmed" maw={420}>
          {description}
        </Text>
        {actionLabel && onAction && (
          <Button variant="light" mt="xs" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </Stack>
    </Card>
  );
}
