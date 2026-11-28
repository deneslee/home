import { type ComponentType } from 'react';
import { SemanticContextTabs } from '@home/ui';
import { useMatches } from '@tanstack/react-router';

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
  const contribution = match?.staticData.contextPanel;
  const panel = contribution && {
    title: contribution.title,
    tabs: contribution.tabs.map(({ id, label, component: TabContent }) => ({
      id,
      label,
      content: <TabContent />,
    })),
  };
  return <SemanticContextTabs key={match?.routeId} panel={panel} />;
}
