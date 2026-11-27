import { Button, Group, Paper, Stack, Text } from "@mantine/core";

interface LiveCounterProps {
  value: number | undefined;
  onIncrement: () => void;
}

export function LiveCounter({ value, onIncrement }: LiveCounterProps) {
  return (
    <Paper p="md" bg="var(--home-surface)">
      <Stack gap="sm">
        <Text fw={600}>Live counter</Text>
        <Group justify="space-between">
          <Text role="status">{value === undefined ? "Loading…" : value}</Text>
          <Button disabled={value === undefined} onClick={onIncrement}>
            Increment
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
}
