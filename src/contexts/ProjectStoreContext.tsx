"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  buildBlankPages,
  buildPagesFromPdf,
  deleteProjectPdf,
  getPdfPageCount,
  getWorkspaceMeta,
  loadWorkspaceMeta,
  removeWorkspaceMeta,
  saveProjectPdf,
  setWorkspaceMeta,
} from "@/lib/project/project-storage";
import { MOCK_PROJECTS } from "@/lib/mock-data";
import { DEFAULT_PROJECT_TAB } from "@/lib/project/constants";
import type { BlankProjectForm, Project, ProjectCategory } from "@/types/project";
import type { ProjectWorkspaceData } from "@/types/project-workspace";

interface CreateUploadInput {
  file: File;
  name?: string;
}

interface ProjectStoreContextValue {
  projects: Project[];
  workspaces: Record<string, ProjectWorkspaceData>;
  getWorkspace: (projectId: string) => ProjectWorkspaceData | null;
  refreshWorkspaces: () => void;
  createFromUpload: (input: CreateUploadInput) => Promise<string>;
  createFromBlank: (form: BlankProjectForm) => Promise<string>;
  deleteProject: (projectId: string) => Promise<void>;
  isHydrated: boolean;
}

const ProjectStoreContext = createContext<ProjectStoreContextValue | null>(null);

const USER_PROJECTS_KEY = "steel-genie-user-projects";
const HIDDEN_PROJECTS_KEY = "steel-genie-hidden-projects";

function loadUserProjects(): Project[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USER_PROJECTS_KEY);
    return raw ? (JSON.parse(raw) as Project[]) : [];
  } catch {
    return [];
  }
}

function saveUserProjects(projects: Project[]) {
  localStorage.setItem(USER_PROJECTS_KEY, JSON.stringify(projects));
}

function loadHiddenProjectIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HIDDEN_PROJECTS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveHiddenProjectIds(ids: string[]) {
  localStorage.setItem(HIDDEN_PROJECTS_KEY, JSON.stringify(ids));
}

function newProjectId() {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function ProjectStoreProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userProjects, setUserProjects] = useState<Project[]>([]);
  const [hiddenProjectIds, setHiddenProjectIds] = useState<string[]>([]);
  const [workspaces, setWorkspaces] = useState<Record<string, ProjectWorkspaceData>>({});
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setUserProjects(loadUserProjects());
    setHiddenProjectIds(loadHiddenProjectIds());
    setWorkspaces(loadWorkspaceMeta());
    setIsHydrated(true);
  }, []);

  const refreshWorkspaces = useCallback(() => {
    setWorkspaces(loadWorkspaceMeta());
  }, []);

  const getWorkspace = useCallback(
    (projectId: string) => workspaces[projectId] ?? getWorkspaceMeta(projectId),
    [workspaces]
  );

  const projects = useMemo(() => {
    const hidden = new Set(hiddenProjectIds);
    return [...userProjects, ...MOCK_PROJECTS].filter((p) => !hidden.has(p.id));
  }, [userProjects, hiddenProjectIds]);

  const createFromUpload = useCallback(
    async ({ file, name }: CreateUploadInput) => {
      const id = newProjectId();
      const pageCount = await getPdfPageCount(file);
      const scale = `1/4" = 1'-0"`;
      const pages = buildPagesFromPdf(id, file.name, pageCount, scale);

      await saveProjectPdf(id, file);

      const workspace: ProjectWorkspaceData = {
        projectId: id,
        source: "upload",
        pdfFileName: file.name,
        pages,
      };
      setWorkspaceMeta(workspace);

      const project: Project = {
        id,
        number: `UP-${String(userProjects.length + 1).padStart(3, "0")}`,
        title: name?.trim() || file.name.replace(/\.pdf$/i, ""),
        cardTitle: name?.trim() || file.name.replace(/\.pdf$/i, ""),
        status: "In Progress",
        category: "mine" as ProjectCategory,
        location: "",
        bidDue: null,
        mainItems: 0,
        totalItems: 0,
        weightTons: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const next = [project, ...userProjects];
      setUserProjects(next);
      saveUserProjects(next);
      setWorkspaces(loadWorkspaceMeta());
      router.push(`/projects/${id}/${DEFAULT_PROJECT_TAB}`);
      return id;
    },
    [router, userProjects]
  );

  const createFromBlank = useCallback(
    async (form: BlankProjectForm) => {
      const id = newProjectId();
      const pages = buildBlankPages(id, form.pages, form.scale);

      const workspace: ProjectWorkspaceData = {
        projectId: id,
        source: "blank",
        pdfFileName: null,
        pages,
      };
      setWorkspaceMeta(workspace);

      const project: Project = {
        id,
        number: form.projectNumber || `BL-${String(userProjects.length + 1).padStart(3, "0")}`,
        title: form.name || "Untitled Project",
        cardTitle: form.name || "Untitled Project",
        status: form.status,
        category: "mine" as ProjectCategory,
        location: form.location,
        bidDue: null,
        mainItems: 0,
        totalItems: 0,
        weightTons: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const next = [project, ...userProjects];
      setUserProjects(next);
      saveUserProjects(next);
      setWorkspaces(loadWorkspaceMeta());
      router.push(`/projects/${id}/${DEFAULT_PROJECT_TAB}`);
      return id;
    },
    [router, userProjects]
  );

  const deleteProject = useCallback(
    async (projectId: string) => {
      const isUserOwned = userProjects.some((p) => p.id === projectId);

      removeWorkspaceMeta(projectId);
      try {
        await deleteProjectPdf(projectId);
      } catch {
        // PDF may not exist for blank or mock projects
      }

      if (isUserOwned) {
        const next = userProjects.filter((p) => p.id !== projectId);
        setUserProjects(next);
        saveUserProjects(next);
      } else {
        const nextHidden = hiddenProjectIds.includes(projectId)
          ? hiddenProjectIds
          : [...hiddenProjectIds, projectId];
        setHiddenProjectIds(nextHidden);
        saveHiddenProjectIds(nextHidden);
      }

      setWorkspaces(loadWorkspaceMeta());
    },
    [userProjects, hiddenProjectIds]
  );

  const value = useMemo(
    () => ({
      projects,
      workspaces,
      getWorkspace,
      refreshWorkspaces,
      createFromUpload,
      createFromBlank,
      deleteProject,
      isHydrated,
    }),
    [
      projects,
      workspaces,
      getWorkspace,
      refreshWorkspaces,
      createFromUpload,
      createFromBlank,
      deleteProject,
      isHydrated,
    ]
  );

  return (
    <ProjectStoreContext.Provider value={value}>
      {children}
    </ProjectStoreContext.Provider>
  );
}

export function useProjectStore() {
  const ctx = useContext(ProjectStoreContext);
  if (!ctx) throw new Error("useProjectStore must be used within ProjectStoreProvider");
  return ctx;
}

export function getProjectByIdFromStore(
  projects: Project[],
  id: string
): Project | undefined {
  return projects.find((p) => p.id === id);
}
