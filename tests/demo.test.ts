import { describe, expect, it } from "vitest";
import { createDemoWorkspace } from "../core/demo";
import { parseWorkspaceFile, toWorkspaceFile } from "../core/domain";

describe("demo fixture integrity", () => {
  it("has the contract seed counts and provenance stamps", () => {
    const workspace = createDemoWorkspace();
    expect(workspace.kind).toBe("demo");
    expect(workspace.numbers).toHaveLength(3);
    expect(workspace.cases).toHaveLength(4);
    expect(workspace.observations).toHaveLength(6);
    expect(workspace.numbers.every(item => item.kind === "demo")).toBe(true);
    expect(workspace.cases.every(item => item.recordKind === "demo")).toBe(true);
    expect(workspace.observations.every(item => item.kind === "demo")).toBe(true);
  });

  it("rejects a mixed-provenance import", () => {
    const workspace = createDemoWorkspace();
    const file = toWorkspaceFile(workspace, "2026-08-10T00:00:00.000Z");
    const mixed = { ...file, payload: { ...file.payload, cases: file.payload.cases.map((item, index) => index === 0 ? { ...item, recordKind: "live" as "demo" } : item) } };
    expect(parseWorkspaceFile(JSON.stringify(mixed)).ok).toBe(false);
  });
});
