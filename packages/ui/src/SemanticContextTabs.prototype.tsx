import { type ReactNode } from 'react';
// Throwaway ticket 15 prototype of the narrowed context panel API.
import { Stack, Tabs, Text, Title } from '@mantine/core';

interface SemanticContextTabsProps {
  panel?: {
    title: string;
    tabs: readonly { id: string; label: string; content: ReactNode }[];
  };
}

export function SemanticContextTabs({ panel }: SemanticContextTabsProps) {
  if (!panel) {
    return (
      <Text c="dimmed" size="sm">
        No context for this page.
      </Text>
    );
  }

  return (
    <Stack gap="xs">
      <Title order={2} size="sm">
        {panel.title}
      </Title>
      <Tabs defaultValue={panel.tabs[0]?.id} keepMounted={false}>
        <Tabs.List aria-label={panel.title}>
          {panel.tabs.map(({ id, label }) => (
            <Tabs.Tab key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {panel.tabs.map(({ id, content }) => (
          <Tabs.Panel key={id} value={id} pt="sm">
            {content}
          </Tabs.Panel>
        ))}
      </Tabs>
    </Stack>
  );
}
