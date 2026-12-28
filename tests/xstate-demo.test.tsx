import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { XStateDemo } from "@/components/xstate-demo";

describe("XStateDemo", () => {
  it("renders the initial count and updates it through the controls", () => {
    render(<XStateDemo />);

    expect(screen.getByText("999")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Increase count" }));
    expect(screen.getByText("1000")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Decrease count" }));
    expect(screen.getByText("999")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("renders and updates the toggle status", () => {
    render(<XStateDemo />);

    expect(screen.getByText("Off")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    expect(screen.getByText("On")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
});
