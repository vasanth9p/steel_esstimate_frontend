"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useProjectStore } from "@/contexts/ProjectStoreContext";
import type { ProjectPageRecord, ProjectWorkspaceData } from "@/types/project-workspace";

interface ProjectWorkspaceContextValue {
  projectId: string;
  workspace: ProjectWorkspaceData | null;
  pages: ProjectPageRecord[];
  hasPages: boolean;
  hasPdf: boolean;
  activePageId: string | null;
  setActivePageId: (id: string | null) => void;
  activePage: ProjectPageRecord | null;
}

const ProjectWorkspaceContext = createContext<ProjectWorkspaceContextValue | null>(
  null
);

export function ProjectWorkspaceProvider({
  projectId,
  children,
}: {
  projectId: string;
  children: ReactNode;
}) {
  const { getWorkspace } = useProjectStore();
  const workspace = getWorkspace(projectId);
  const pages = useMemo(() => workspace?.pages ?? [], [workspace?.pages]);
  const hasPages = pages.length > 0;
  const hasPdf = workspace?.source === "upload" && !!workspace.pdfFileName;

  const [activePageId, setActivePageId] = useState<string | null>(null);

  useEffect(() => {
    if (pages.length === 0) {
      setActivePageId(null);
      return;
    }
    if (!activePageId || !pages.some((p) => p.id === activePageId)) {
      setActivePageId(pages[0].id);
    }
  }, [pages, activePageId]);

  const activePage = useMemo(
    () => pages.find((p) => p.id === activePageId) ?? pages[0] ?? null,
    [pages, activePageId]
  );

  const value = useMemo(
    () => ({
      projectId,
      workspace,
      pages,
      hasPages,
      hasPdf,
      activePageId: activePage?.id ?? null,
      setActivePageId,
      activePage,
    }),
    [projectId, workspace, pages, hasPages, hasPdf, activePage, setActivePageId]
  );

  return (
    <ProjectWorkspaceContext.Provider value={value}>
      {children}
    </ProjectWorkspaceContext.Provider>
  );
}

export function useProjectWorkspace() {
  const ctx = useContext(ProjectWorkspaceContext);
  if (!ctx) {
    throw new Error("useProjectWorkspace must be used within ProjectWorkspaceProvider");
  }
  return ctx;
}
