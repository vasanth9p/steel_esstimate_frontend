"use client";

import { notFound } from "next/navigation";
import { useEffect } from "react";
import {
  getProjectByIdFromStore,
  useProjectStore,
} from "@/contexts/ProjectStoreContext";
import { ProjectWorkspaceProvider } from "@/contexts/ProjectWorkspaceContext";
import { GenieTopBar } from "@/components/layout/GenieTopBar";
import { ProjectNavSidebar } from "./ProjectNavSidebar";
import { ProjectPropertiesPanel } from "./ProjectPropertiesPanel";
import { ProjectTabNav } from "./ProjectTabNav";

interface ProjectWorkspaceShellProps {
  projectId: string;
  children: React.ReactNode;
  variant?: "plans" | "full";
}

export function ProjectWorkspaceShell({
  projectId,
  children,
  variant = "plans",
}: ProjectWorkspaceShellProps) {
  const { projects, isHydrated } = useProjectStore();
  const project = getProjectByIdFromStore(projects, projectId);

  useEffect(() => {
    document.body.classList.add("genie-app");
    return () => document.body.classList.remove("genie-app");
  }, []);

  if (!isHydrated) {
    return (
      <div className="genie-shell" style={{ height: "100dvh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--genie-text-muted)" }}>Loading project…</p>
      </div>
    );
  }

  if (!project) {
    notFound();
  }

  const displayName = project.cardTitle ?? project.title ?? "Project";

  return (
    <ProjectWorkspaceProvider projectId={projectId}>
      <div className="genie-shell" style={{ height: "100dvh" }}>
        <GenieTopBar
          projectId={projectId}
          projectName={displayName}
          center={<ProjectTabNav projectId={projectId} />}
        />
        <div className="project-workspace">
          <ProjectNavSidebar />
          {variant === "plans" ? (
            <>
              <div className="project-center">{children}</div>
              <ProjectPropertiesPanel />
            </>
          ) : (
            <div
              className="project-center"
              style={{ flex: 1, display: "flex", flexDirection: "column" }}
            >
              <div className="embedded-panel">{children}</div>
            </div>
          )}
        </div>
      </div>
    </ProjectWorkspaceProvider>
  );
}
