import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, UserAvatar, getInitials } from "@devfellowship/components";

/**
 * Smoke test for the design-system wiring.
 *
 * This exists so the CI "Smoke tests (vitest)" step is not dead scaffolding:
 * before this file, the template shipped a CI step that always printed
 * "No test script found" and skipped. A template that appears to have test
 * coverage but does not is worse than one that openly has none.
 */
describe("@devfellowship/components", () => {
  it("renders a Button from the design system", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeDefined();
  });

  it("renders a UserAvatar with initials when no image is given", () => {
    render(<UserAvatar name="Ada Lovelace" />);
    expect(screen.getByText(getInitials("Ada Lovelace"))).toBeDefined();
  });
});
