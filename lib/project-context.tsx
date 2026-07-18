"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  createEmptyProject,
  loadProject,
  projectReducer,
  saveProject,
  type ProjectAction,
} from "@/lib/project-store";
import type { AlignProject } from "@/lib/types";

type ProjectContextValue = {
  project: AlignProject;
  dispatch: Dispatch<ProjectAction>;
  isHydrated: boolean;
};

const ProjectContext = createContext<ProjectContextValue | null>(null);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [project, dispatch] = useReducer(projectReducer, undefined, createEmptyProject);
  const [isHydrated, setIsHydrated] = useState(false);

  // Reads localStorage once after mount so server-rendered and first-client-render
  // output match; only then do we know whether a persisted project exists.
  useEffect(() => {
    const stored = loadProject();
    if (stored) {
      dispatch({ type: "LOAD_PROJECT", project: stored });
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time localStorage hydration on mount
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveProject(project);
  }, [project, isHydrated]);

  const value = useMemo(() => ({ project, dispatch, isHydrated }), [project, isHydrated]);

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject(): ProjectContextValue {
  const ctx = useContext(ProjectContext);
  if (!ctx) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return ctx;
}
