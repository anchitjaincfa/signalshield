"use client";

import { parseWorkspaceFile, toWorkspaceFile, type DemoWorkspace } from "./domain";
import { createDemoWorkspace } from "./demo";

const STORAGE_KEY = "signalshield-demo-workspace-v1";

export function loadWorkspace(): DemoWorkspace {
  if (typeof window === "undefined") return createDemoWorkspace();
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return createDemoWorkspace();
  const parsed = parseWorkspaceFile(raw);
  return parsed.ok ? parsed.value : createDemoWorkspace();
}

export function saveWorkspace(workspace: DemoWorkspace): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toWorkspaceFile(workspace, new Date().toISOString())));
}

export function clearWorkspaceStorage(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function downloadWorkspace(workspace: DemoWorkspace): void {
  if (typeof window === "undefined") return;
  const file = toWorkspaceFile(workspace, new Date().toISOString());
  const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "signalshield-demo-workspace.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

export { STORAGE_KEY };
