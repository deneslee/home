import { defaultShellPanelState } from '@home/ui';
import { fireEvent, render, screen } from '@test-utils';
import { useShellPanels } from './useShellPanels';

test('starts from the request preferences and saves edits without changing another store', () => {
  function Panels({ label, width }: { label: string; width: number }) {
    const { sidebarState, onSidebarChange } = useShellPanels({
      sidebarState: { ...defaultShellPanelState, width },
      contextState: defaultShellPanelState,
    });

    return (
      <button type="button" onClick={() => onSidebarChange({ width: width + 16 })}>
        {label}: {sidebarState.width}
      </button>
    );
  }

  render(
    <>
      <Panels label="First sidebar" width={240} />
      <Panels label="Second sidebar" width={280} />
    </>
  );

  fireEvent.click(screen.getByRole('button', { name: 'First sidebar: 240' }));
  expect(screen.getByRole('button', { name: 'First sidebar: 256' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Second sidebar: 280' })).toBeInTheDocument();

  const cookie = document.cookie
    .split('; ')
    .find((value) => value.startsWith('home-shell-panels='));
  expect(decodeURIComponent(cookie ?? '')).toContain('"width":256');
  document.cookie = 'home-shell-panels=; Max-Age=0; Path=/';
});
