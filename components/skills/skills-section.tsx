import { SectionHeading } from "@/components/ui/section-heading";
import type { Education, Experience, Project, Skill } from "@/lib/content";
import { InventoryGrid } from "./inventory-grid";

type SkillsSectionProps = {
  skills: Skill[];
  projects: Project[];
  // Roles count as evidence too, through the stack each one lists.
  roles?: Experience[];
  // And so do qualifications, through theirs.
  education?: Education[];
};

function uses(stack: string[] | undefined, skill: Skill) {
  const name = skill.name.toLowerCase();
  return (stack ?? []).some((tech) => tech.toLowerCase() === name);
}

export function SkillsSection({
  skills,
  projects,
  roles = [],
  education = [],
}: SkillsSectionProps) {
  const items = skills
    .map((skill) => ({
      ...skill,
      usedIn: [
        ...projects
          .filter((project) => uses(project.stack, skill))
          .map((project) => project.name),
        // Two roles at one place count once.
        ...new Set(
          roles
            .filter((role) => uses(role.stack, skill))
            .map((role) => role.org),
        ),
        ...education
          .filter((entry) => uses(entry.stack, skill))
          .map((entry) => entry.short),
        ...(skill.alsoUsedIn ?? []),
      ],
    }))
    // The best-evidenced skills lead each pocket. Ties keep the order in
    // content/skills.json, since sort is stable.
    .sort((a, b) => b.usedIn.length - a.usedIn.length);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-page scroll-mt-4 px-4 py-14"
    >
      <SectionHeading id="skills-heading">skills</SectionHeading>
      <div className="mt-7">
        <InventoryGrid items={items} />
      </div>
    </section>
  );
}
