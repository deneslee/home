import { fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { expect, test, vi } from "vite-plus/test";

import { LiveCounter, theme } from "@home/ui";

test("presents the current count and requests an increment", () => {
  const increment = vi.fn();

  render(
    <MantineProvider theme={theme}>
      <LiveCounter value={4} onIncrement={increment} />
    </MantineProvider>,
  );

  expect(screen.getByRole("status")).toHaveTextContent("4");
  fireEvent.click(screen.getByRole("button", { name: "Increment" }));
  expect(increment).toHaveBeenCalledOnce();
});
