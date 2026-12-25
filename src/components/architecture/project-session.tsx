"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export const projectNamePattern = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
export const windowsPathPattern = /^[a-z]:\\[^<>:"|?*\r\n]+$/i;

type ProjectSessionValue = {
  projectName: string;
  setProjectName: (value: string) => void;
  localDirectory: string;
  setLocalDirectory: (value: string) => void;
};

const ProjectSessionContext = createContext<ProjectSessionValue | null>(null);

export function ProjectSessionProvider({ children }: { children: ReactNode }) {
  const [projectName, setProjectName] = useState("prompt-library-studio");
  const [localDirectory, setLocalDirectory] = useState("");

  return (
    <ProjectSessionContext.Provider
      value={{ projectName, setProjectName, localDirectory, setLocalDirectory }}
    >
      {children}
    </ProjectSessionContext.Provider>
  );
}

export function useProjectSession() {
  const session = useContext(ProjectSessionContext);
  if (!session) throw new Error("ProjectSessionProvider is required");
  return session;
}
