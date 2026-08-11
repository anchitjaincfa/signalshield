"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createDemoWorkspace } from "../core/demo";
import { clearWorkspaceStorage, loadWorkspace, saveWorkspace } from "../core/storage";
import type { DemoWorkspace } from "../core/domain";

interface WorkspaceContextValue {
  workspace: DemoWorkspace;
  hydrated: boolean;
  updateWorkspace: (updater: (workspace: DemoWorkspace) => DemoWorkspace) => void;
  resetWorkspace: () => void;
  deleteWorkspace: () => void;
  importWorkspace: (workspace: DemoWorkspace) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<DemoWorkspace>(createDemoWorkspace);
  const [hydrated, setHydrated] = useState(false);

  useEffect(function() {
    setWorkspace(loadWorkspace());
    setHydrated(true);
  }, []);

  useEffect(function() {
    if (hydrated) saveWorkspace(workspace);
  }, [workspace, hydrated]);

  const value = useMemo<WorkspaceContextValue>(function() {
    return {
      workspace,
      hydrated,
      updateWorkspace: function(updater) {
        setWorkspace(function(current) {
          const next = updater(current);
          return { ...next, kind: "demo", schemaVersion: 1, workspaceId: "demo-local", updatedAt: new Date().toISOString() };
        });
      },
      resetWorkspace: function() {
        setWorkspace(createDemoWorkspace());
      },
      deleteWorkspace: function() {
        clearWorkspaceStorage();
        setWorkspace({ ...createDemoWorkspace(), numbers: [], cases: [], observations: [], profile: { ...createDemoWorkspace().profile, legalName: "", publicName: "", contactName: "", contactEmail: "" } });
      },
      importWorkspace: function(next) {
        setWorkspace({ ...next, kind: "demo", schemaVersion: 1, workspaceId: "demo-local", updatedAt: new Date().toISOString() });
      }
    };
  }, [workspace, hydrated]);

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return value;
}
