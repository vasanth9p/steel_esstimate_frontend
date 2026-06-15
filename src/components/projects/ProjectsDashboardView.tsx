"use client";

import { Grid3X3, List, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useProjectStore } from "@/contexts/ProjectStoreContext";
import type { ProjectsTab, ViewLayout } from "@/types/project";
import { AddProjectCard } from "./AddProjectCard";
import { AddProjectModal } from "./AddProjectModal";
import { ProjectGrid } from "./ProjectGrid";
import { ProjectList } from "./ProjectList";

export function ProjectsDashboardView() {
  const { projects } = useProjectStore();
  const [viewLayout, setViewLayout] = useState<ViewLayout>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<ProjectsTab>("mine");
  const [modalOpen, setModalOpen] = useState(false);

  const tabCounts = useMemo(
    () => ({
      mine: projects.filter((p) => p.category === "mine").length,
      company: projects.filter((p) => p.category === "company").length,
      examples: projects.filter((p) => p.category === "example").length,
    }),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (activeTab === "mine") return p.category === "mine";
      if (activeTab === "company") return p.category === "company";
      return p.category === "example";
    });
    if (!q) return list;
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.cardTitle?.toLowerCase().includes(q) ?? false) ||
        p.number.toLowerCase().includes(q)
    );
  }, [searchQuery, activeTab, projects]);

  return (
    <div className="projects-page">
      <div className="projects-page__title-row">
        <h1 className="projects-page__title">Projects</h1>
        <div className="projects-search-row">
          <div className="projects-search">
            <Search
              className="h-4 w-4"
              style={{
                position: "absolute",
                left: "0.75rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--genie-text-dim)",
                pointerEvents: "none",
              }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
            />
          </div>
          <div className="projects-view-toggle" role="group" aria-label="View layout">
            <button
              type="button"
              className={viewLayout === "grid" ? "is-active" : ""}
              onClick={() => setViewLayout("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
              Grid
            </button>
            <button
              type="button"
              className={viewLayout === "list" ? "is-active" : ""}
              onClick={() => setViewLayout("list")}
            >
              <List className="h-4 w-4" />
              Table
            </button>
          </div>
        </div>
      </div>

      <div className="projects-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          className={`projects-tab ${activeTab === "mine" ? "is-active" : ""}`}
          onClick={() => setActiveTab("mine")}
        >
          My Projects ({tabCounts.mine})
        </button>
        <button
          type="button"
          role="tab"
          className={`projects-tab ${activeTab === "company" ? "is-active" : ""}`}
          onClick={() => setActiveTab("company")}
        >
          Company Projects ({tabCounts.company})
        </button>
        <button
          type="button"
          role="tab"
          className={`projects-tab ${activeTab === "examples" ? "is-active" : ""}`}
          onClick={() => setActiveTab("examples")}
        >
          Examples ({tabCounts.examples})
        </button>
      </div>

      {viewLayout === "grid" ? (
        <div className="projects-grid">
          <AddProjectCard onClick={() => setModalOpen(true)} />
          <ProjectGrid projects={filteredProjects} />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="add-project-card"
              style={{ minHeight: "auto", padding: "0.5rem 1rem", flexDirection: "row" }}
            >
              + Add project
            </button>
          </div>
          <ProjectList projects={filteredProjects} dark />
        </div>
      )}

      <AddProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
