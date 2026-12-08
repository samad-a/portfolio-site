import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import packageJson from "./package.json";

// Vercel runs the Node in package.json's engines, CI runs the one in each
// workflow, and @types/node describes what code may use. If they drift
// apart, CI tests a different Node from production, or the types allow APIs
// the server doesn't have.
const engineMajor = packageJson.engines.node.match(/^(\d+)\.x$/)?.[1];

const workflows = path.join(__dirname, ".github", "workflows");
const workflowVersions = readdirSync(workflows).flatMap((file) =>
  [
    ...readFileSync(path.join(workflows, file), "utf8").matchAll(
      /node-version:\s*["']?([^\s"']+)/g,
    ),
  ].map((match) => [file, match[1]] as const),
);

describe("the Node version", () => {
  it("is pinned to one major version for Vercel", () => {
    expect(engineMajor).toBeDefined();
  });

  it("is used by every CI workflow", () => {
    expect(workflowVersions.length).toBeGreaterThan(0);
    for (const [file, version] of workflowVersions) {
      expect(version, file).toBe(engineMajor);
    }
  });

  it("matches the Node types", () => {
    const types = packageJson.devDependencies["@types/node"];

    expect(types.match(/(\d+)\./)?.[1]).toBe(engineMajor);
  });
});
