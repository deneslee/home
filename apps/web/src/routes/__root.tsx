import mantineCoreStyles from '@mantine/core/styles.css?url';

import { cssVariablesResolver, theme } from '@home/ui';
import { type QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Scripts } from '@tanstack/react-router';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import { ShellLayout } from '../shell/ShellLayout';

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'home' },
    ],
    links: [
      { rel: 'stylesheet', href: mantineCoreStyles },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
  }),
  component: ShellLayout,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <HeadContent />
      </head>
      <body>
        <MantineProvider cssVariablesResolver={cssVariablesResolver} theme={theme}>
          {children}
        </MantineProvider>
        <Scripts />
      </body>
    </html>
  );
}
