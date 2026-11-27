import type { FileRoutesByTo } from '../routeTree.gen';

export interface NavigationItem {
  label: string;
  icon: string;
  to: keyof FileRoutesByTo;
  children?: readonly NavigationItem[];
}

export const navigationGroups: readonly { label: string; items: readonly NavigationItem[] }[] = [
  {
    label: 'Workspace',
    items: [{ label: 'Home', icon: '⌂', to: '/' }],
  },
];

export const settingsLink: NavigationItem = { label: 'Settings', icon: '⚙', to: '/settings' };
