import { useRef, useState, type ReactNode } from 'react';
import { ActionIcon, Box, Group, Stack } from '@mantine/core';

export interface ShellPanelState {
  width: number;
  collapsed: boolean;
  docked: boolean;
  open: boolean;
}

export const defaultShellPanelState: ShellPanelState = {
  width: 224,
  collapsed: false,
  docked: true,
  open: true,
};

export const shellPanelWidths = { minimum: 176, maximum: 360, compact: 52 };

export function clampShellPanelWidth(width: number) {
  return Math.min(shellPanelWidths.maximum, Math.max(shellPanelWidths.minimum, width));
}
export type ChangeShellPanel = (change: Partial<ShellPanelState>) => void;
type PanelContent = ReactNode | ((view: { compact: boolean }) => ReactNode);

export function renderPanelContent(content: PanelContent, compact: boolean) {
  return typeof content === 'function' ? content({ compact }) : content;
}

interface ShellPanelProps {
  name: 'sidebar' | 'context';
  panel: ShellPanelState;
  onChange: ChangeShellPanel;
  content: PanelContent;
}

export function ShellPanel({ name, panel, onChange, content }: ShellPanelProps) {
  const [hovering, setHovering] = useState(false);
  const compact = panel.collapsed && !hovering;
  const width = compact ? shellPanelWidths.compact : panel.width;
  const dragStart = useRef<{ x: number; width: number } | undefined>(undefined);
  const { minimum, maximum } = shellPanelWidths;
  const direction = name === 'sidebar' ? 1 : -1;

  function resize(width: number) {
    onChange({ width: clampShellPanelWidth(width) });
  }

  return (
    <Stack
      component="section"
      aria-label={name === 'sidebar' ? 'Sidebar panel' : 'Context panel'}
      bg="var(--mantine-color-body)"
      h="100%"
      w={width}
      p="xs"
      gap="xs"
      style={{
        position: 'relative',
        alignSelf: name === 'context' ? 'flex-end' : 'flex-start',
        borderInlineEnd:
          name === 'sidebar' ? '1px solid var(--mantine-color-default-border)' : undefined,
        borderInlineStart:
          name === 'context' ? '1px solid var(--mantine-color-default-border)' : undefined,
      }}
      onPointerEnter={() => {
        if (panel.collapsed) {
          setHovering(true);
        }
      }}
      onPointerLeave={() => setHovering(false)}
    >
      <Group gap={4} wrap="nowrap">
        <ActionIcon
          aria-label={`${panel.collapsed ? 'Expand' : 'Collapse'} ${name}`}
          onClick={() => {
            setHovering(false);
            onChange({ collapsed: !panel.collapsed });
          }}
        >
          <span aria-hidden="true">{panel.collapsed ? '+' : '−'}</span>
        </ActionIcon>
        {!compact && (
          <ActionIcon
            aria-label={`Dock ${name}`}
            aria-pressed={panel.docked}
            variant={panel.docked ? 'filled' : 'default'}
            onClick={() => onChange({ docked: !panel.docked })}
          >
            <span aria-hidden="true">⊡</span>
          </ActionIcon>
        )}
      </Group>
      <Box style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        {renderPanelContent(content, compact)}
      </Box>
      {!panel.collapsed && (
        <Box
          role="separator"
          aria-label={`Resize ${name}`}
          aria-orientation="vertical"
          aria-valuemin={minimum}
          aria-valuemax={maximum}
          aria-valuenow={panel.width}
          tabIndex={0}
          className="mantine-focus-auto"
          style={{
            position: 'absolute',
            insetBlock: 0,
            insetInlineEnd: name === 'sidebar' ? 0 : undefined,
            insetInlineStart: name === 'context' ? 0 : undefined,
            width: 6,
            cursor: 'col-resize',
            touchAction: 'none',
          }}
          onPointerDown={(event) => {
            if (event.button !== 0) {
              return;
            }
            dragStart.current = { x: event.clientX, width: panel.width };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const start = dragStart.current;
            if (start) {
              resize(start.width + (event.clientX - start.x) * direction);
            }
          }}
          onPointerUp={(event) => {
            const start = dragStart.current;
            if (start) {
              resize(start.width + (event.clientX - start.x) * direction);
            }
          }}
          onLostPointerCapture={() => {
            dragStart.current = undefined;
          }}
          onDoubleClick={() => resize(defaultShellPanelState.width)}
          onKeyDown={(event) => {
            switch (event.key) {
              case 'ArrowLeft':
                resize(panel.width - 16 * direction);
                break;
              case 'ArrowRight':
                resize(panel.width + 16 * direction);
                break;
              case 'Home':
                resize(minimum);
                break;
              case 'End':
                resize(maximum);
                break;
              default:
                return;
            }
            event.preventDefault();
          }}
        />
      )}
    </Stack>
  );
}
