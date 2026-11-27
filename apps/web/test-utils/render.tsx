import { cssVariablesResolver, theme } from '@home/ui';
import { render as testingLibraryRender } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';

export function render(ui: React.ReactNode) {
  return testingLibraryRender(ui, {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <MantineProvider cssVariablesResolver={cssVariablesResolver} theme={theme} env="test">
        {children}
      </MantineProvider>
    ),
  });
}
