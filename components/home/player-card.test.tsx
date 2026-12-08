import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlayerCard } from "./player-card";

describe("PlayerCard", () => {
  it("shows a labelled avatar", () => {
    render(<PlayerCard />);

    expect(
      screen.getByRole("img", { name: "Pixel avatar of Samad" }),
    ).toBeInTheDocument();
  });

  it("pairs each stat name with its value", () => {
    render(<PlayerCard />);

    const stats = screen.getByLabelText("Player stats");
    const names = within(stats).getAllByRole("term");
    const values = within(stats).getAllByRole("definition");

    expect(names.map((name) => name.textContent)).toEqual([
      "class",
      "level",
      "base",
      "status",
    ]);
    expect(values).toHaveLength(names.length);
  });

  it("opens to show education", () => {
    const { container } = render(<PlayerCard />);
    const details = container.querySelector("details")!;
    expect(details).not.toHaveAttribute("open");

    fireEvent.click(screen.getByText("education"));

    expect(details).toHaveAttribute("open");
    expect(within(details).getByText("BSc Computer Science")).toBeVisible();
    expect(
      within(details).getByText("The University of Edinburgh, 2023–2027"),
    ).toBeInTheDocument();
    expect(
      within(details).getByText("Edinburgh Award (Digital Skills Specialist)"),
    ).toBeInTheDocument();
  });
});
