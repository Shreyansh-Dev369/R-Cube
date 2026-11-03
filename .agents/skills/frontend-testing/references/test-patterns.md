# Component Testing Patterns with Vitest

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { CounterButton } from "./CounterButton";

describe("CounterButton", () => {
  it("increments count on click and updates aria-label", async () => {
    const user = userEvent.setup();
    render(<CounterButton initialCount={0} />);

    const button = screen.getByRole("button", { name: /count: 0/i });
    await user.click(button);

    expect(screen.getByRole("button", { name: /count: 1/i })).toBeInTheDocument();
  });
});
```