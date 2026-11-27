import { type ComponentType } from 'react';
import { useMatches } from '@tanstack/react-router';
import { Stack, Tabs, Text, Title } from '@mantine/core';

interface ContextTab {
  id: string;
  label: string;
  component: ComponentType;
}

interface ContextPanel {
  title: string;
  tabs: readonly [ContextTab, ...ContextTab[]];
}

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    contextPanel?: ContextPanel;
  }
}

export function RouteContext() {
  const match = useMatches({ select: (matches) => matches.at(-1) });
  const contextPanel = match?.staticData.contextPanel;

  if (!match || !contextPanel) {
    return (
      <Text c="dimmed" size="sm">
        No context for this page.
      </Text>
    );
  }

  return (
    <Stack gap="xs">
      <Title order={2} size="sm">
        {contextPanel.title}
      </Title>
      <Tabs key={match.routeId} defaultValue={contextPanel.tabs[0].id} keepMounted={false}>
        <Tabs.List aria-label={contextPanel.title}>
          {contextPanel.tabs.map(({ id, label }) => (
            <Tabs.Tab key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {contextPanel.tabs.map(({ id, component: TabContent }) => (
          <Tabs.Panel key={id} value={id} pt="sm">
            <TabContent />
          </Tabs.Panel>
        ))}
      </Tabs>
    </Stack>
  );
}
