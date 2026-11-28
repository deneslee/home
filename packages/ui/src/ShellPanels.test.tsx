import { useState } from 'react';
import { defaultShellPanelState, GlobalNav, ShellFrame } from '@home/ui';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vite-plus/test';
import { MantineProvider } from '@mantine/core';

function Panels() {
  const [sidebar, setSidebar] = useState(defaultShellPanelState);
  const [context, setContext] = useState(defaultShellPanelState);
  return (
    <ShellFrame
      globalNav={(controls) => <GlobalNav {...controls} />}
      sidebar={({ compact }) => <p>{compact ? 'H' : 'Home link'}</p>}
      sidebarState={sidebar}
      onSidebarChange={(change) => setSidebar((state) => ({ ...state, ...change }))}
      context={<p>Context details</p>}
      contextState={context}
      onContextChange={(change) => setContext((state) => ({ ...state, ...change }))}
    >
      <h1>Home</h1>
    </ShellFrame>
  );
}

test('a collapsed panel can temporarily expand without changing its docked width', () => {
  render(
    <MantineProvider>
      <Panels />
    </MantineProvider>
  );
  fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
  expect(screen.queryByText('Home link')).not.toBeInTheDocument();
  expect(screen.queryByRole('separator', { name: 'Resize sidebar' })).not.toBeInTheDocument();

  const sidebar = screen.getByRole('region', { name: 'Sidebar panel' });
  fireEvent.pointerEnter(sidebar);
  expect(screen.getByText('Home link')).toBeVisible();
  expect(screen.queryByRole('separator', { name: 'Resize sidebar' })).not.toBeInTheDocument();
  fireEvent.pointerLeave(sidebar);
  expect(screen.queryByText('Home link')).not.toBeInTheDocument();
});

test('a panel can be undocked, resized within its bounds and reset', () => {
  render(
    <MantineProvider>
      <Panels />
    </MantineProvider>
  );
  const dock = screen.getByRole('button', { name: 'Dock context' });
  expect(dock).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(dock);
  expect(dock).toHaveAttribute('aria-pressed', 'false');

  const resize = screen.getByRole('separator', { name: 'Resize context' });
  expect(resize).toHaveAttribute('aria-valuenow', '224');
  fireEvent.keyDown(resize, { key: 'ArrowLeft' });
  expect(resize).toHaveAttribute('aria-valuenow', '240');
  fireEvent.keyDown(resize, { key: 'End' });
  fireEvent.keyDown(resize, { key: 'ArrowLeft' });
  expect(resize).toHaveAttribute('aria-valuenow', '360');
  fireEvent.doubleClick(resize);
  expect(resize).toHaveAttribute('aria-valuenow', '224');
});

test('phone drawers open from the header without desktop panel controls', () => {
  const original = window.matchMedia;
  window.matchMedia = (query) => {
    const media = original(query);
    Object.defineProperty(media, 'matches', { value: query.includes('max-width') });
    return media;
  };

  try {
    render(
      <MantineProvider env="test">
        <Panels />
      </MantineProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Toggle navigation' }));
    expect(screen.getByRole('dialog', { name: 'Navigation' })).toHaveTextContent('Home link');
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Context' }));
    expect(screen.getByRole('dialog', { name: 'Context' })).toHaveTextContent('Context details');
  } finally {
    window.matchMedia = original;
  }
});
