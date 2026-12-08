import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Education, Experience, Project, Skill } from "@/lib/content";
import {
  type InventoryItem,
  InventoryGrid,
  lineLength,
} from "./inventory-grid";
import { InventorySlot } from "./inventory-slot";
import { SkillsSection } from "./skills-section";

const git: InventoryItem = {
  name: "Git",
  category: "tool",
  item: "git",
  usedIn: [],
};
const react: InventoryItem = {
  name: "React",
  category: "framework",
  item: "react",
  usedIn: ["Blockr"],
};

// The box under the grid is hidden from screen readers, so find it by its hint.
function detailsBox() {
  return screen.getByText(/inspect it/).closest("[aria-hidden]") as HTMLElement;
}

describe("InventorySlot", () => {
  it("is a button named after the skill, with its item drawn", () => {
    render(<InventorySlot skill={git} />);

    const slot = screen.getByRole("button", { name: "Git" });
    expect(slot).toHaveAttribute("type", "button");
    expect(slot.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("marks itself active only when told to", () => {
    const { rerender } = render(<InventorySlot skill={git} />);
    expect(screen.getByRole("button")).not.toHaveAttribute("data-active");

    rerender(<InventorySlot skill={git} active />);
    expect(screen.getByRole("button")).toHaveAttribute("data-active");
  });
});

describe("InventoryGrid", () => {
  it("sorts the skills into a headed list for each kind, in a set order", () => {
    render(<InventoryGrid items={[git, react]} />);

    expect(
      screen.getAllByRole("heading").map((heading) => heading.textContent),
    ).toEqual(["frameworks & libraries1", "tools1"]);
    const slots = (name: string) =>
      within(screen.getByRole("list", { name: new RegExp(name) }))
        .getAllByRole("button")
        .map((button) => button.textContent);
    expect(slots("frameworks")).toEqual(["React"]);
    expect(slots("tools")).toEqual(["Git"]);
  });

  it("gives each slot its details as a description", () => {
    render(<InventoryGrid items={[git, react]} />);

    expect(
      screen.getByRole("button", { name: "Git" }),
    ).toHaveAccessibleDescription("tool");
    expect(
      screen.getByRole("button", { name: "React" }),
    ).toHaveAccessibleDescription("framework · used in Blockr");
  });

  it("asks the visitor to pick an item until they do", () => {
    render(<InventoryGrid items={[git, react]} />);

    expect(detailsBox()).toHaveTextContent("select an item to inspect it");
    expect(screen.getByRole("button", { name: "Git" })).not.toHaveAttribute(
      "data-active",
    );
  });

  it.each([
    ["pointing at", fireEvent.pointerEnter],
    ["focusing", fireEvent.focus],
    ["clicking", fireEvent.click],
  ])("shows a skill's details on %s its slot", (_action, fire) => {
    render(<InventoryGrid items={[git, react]} />);
    const box = detailsBox();

    fire(screen.getByRole("button", { name: "React" }));

    expect(box).toHaveTextContent("React");
    expect(box).toHaveTextContent("framework · used in Blockr");
    expect(screen.getByRole("button", { name: "React" })).toHaveAttribute(
      "data-active",
    );
  });

  it("keeps the last item's details when the pointer leaves", () => {
    render(<InventoryGrid items={[git, react]} />);
    const box = detailsBox();
    const slot = screen.getByRole("button", { name: "Git" });

    fireEvent.pointerEnter(slot);
    fireEvent.pointerLeave(slot);

    expect(box).toHaveTextContent("Git");
  });
});

describe("InventoryGrid folding", () => {
  const many: InventoryItem[] = Array.from(
    { length: lineLength + 2 },
    (_, index) => ({
      name: `Tool ${index + 1}`,
      category: "tool",
      item: "git",
      usedIn: [],
    }),
  );
  const slots = () =>
    within(screen.getByRole("list", { name: /tools/ }))
      .queryAllByRole("button")
      .map((button) => button.textContent);

  it("leaves a pocket that fits on one line alone", () => {
    render(<InventoryGrid items={many.slice(0, lineLength)} />);

    expect(slots()).toHaveLength(lineLength);
    expect(screen.queryByRole("button", { name: /more/ })).toBeNull();
  });

  it("shows one line, then a tile that opens and closes the rest", () => {
    render(<InventoryGrid items={many} />);

    expect(slots()).toHaveLength(lineLength);
    const tile = screen.getByRole("button", { name: "show +3 more tools" });
    expect(tile).toHaveAttribute("aria-expanded", "false");
    expect(tile).toHaveTextContent("show +3 more tools");

    fireEvent.click(tile);
    expect(slots()).toHaveLength(many.length + 1);
    expect(slots().at(-2)).toBe(`Tool ${many.length}`);
    expect(tile).toHaveAttribute("aria-expanded", "true");
    expect(tile).toHaveAccessibleName("show fewer tools");

    fireEvent.click(tile);
    expect(slots()).toHaveLength(lineLength);
  });

  it("counts the pocket's full size in its heading", () => {
    render(<InventoryGrid items={many} />);

    expect(screen.getByRole("heading")).toHaveTextContent(
      `tools${many.length}`,
    );
  });
});

describe("SkillsSection", () => {
  const skills: Skill[] = [
    { name: "TypeScript", category: "language", item: "typescript" },
    { name: "Kotlin", category: "language", item: "kotlin" },
  ];
  const projects = [
    { name: "Blockr", stack: ["typescript", "React"] },
    { name: "Site", stack: ["TypeScript"] },
  ] as Project[];

  it("lists the projects that use each skill, ignoring case", () => {
    render(<SkillsSection skills={skills} projects={projects} />);

    expect(
      screen.getByRole("button", { name: "TypeScript" }),
    ).toHaveAccessibleDescription("language · used in Blockr, Site");
    expect(
      screen.getByRole("button", { name: "Kotlin" }),
    ).toHaveAccessibleDescription("language");
  });

  it("counts roles once per organisation, after the projects", () => {
    const roles = [
      { org: "NatWest", stack: ["TypeScript"] },
      { org: "Uni", stack: ["Kotlin"] },
      { org: "Uni", stack: ["Kotlin"] },
      { org: "Council" },
    ] as Experience[];
    render(<SkillsSection skills={skills} projects={projects} roles={roles} />);

    expect(
      screen.getByRole("button", { name: "TypeScript" }),
    ).toHaveAccessibleDescription("language · used in Blockr, Site, NatWest");
    expect(
      screen.getByRole("button", { name: "Kotlin" }),
    ).toHaveAccessibleDescription("language · used in Uni");
  });

  it("counts qualifications and other evidence too", () => {
    const education = [
      { short: "BSc coursework", stack: ["Kotlin"] },
    ] as Education[];
    const withNote: Skill[] = [{ ...skills[1], alsoUsedIn: ["high school"] }];
    render(
      <SkillsSection
        skills={withNote}
        projects={projects}
        education={education}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Kotlin" }),
    ).toHaveAccessibleDescription(
      "language · used in BSc coursework, high school",
    );
  });

  it("puts the skills with the most evidence first", () => {
    const reversed = [...skills].reverse();
    render(<SkillsSection skills={reversed} projects={projects} />);

    expect(
      screen.getAllByRole("button").map((button) => button.textContent),
    ).toEqual(["TypeScript", "Kotlin"]);
  });

  it("is a region named by its heading", () => {
    render(<SkillsSection skills={skills} projects={projects} />);

    expect(screen.getByRole("region", { name: /skills/ })).toHaveAttribute(
      "id",
      "skills",
    );
  });
});
