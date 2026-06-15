"use client";

import { useMemo, useState } from "react";
import { MOCK_PROJECTS } from "@/lib/mock-data";
import type { ViewLayout } from "@/types/project";
import { AddProjectCard } from "../projects/AddProjectCard";
import { AddProjectModal } from "../projects/AddProjectModal";
import { ProjectGrid } from "../projects/ProjectGrid";
import { ProjectList } from "../projects/ProjectList";
import { AppShell } from "./AppShell";
import { Header } from "./Header";

export function DashboardShell() {
  const [viewLayout, setViewLayout] = useState<ViewLayout>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_PROJECTS;
    return MOCK_PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.number.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <Header
          viewLayout={viewLayout}
          onViewLayoutChange={setViewLayout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuToggle={onMenuToggle}
        />
      )}
    >
      {viewLayout === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <AddProjectCard onClick={() => setModalOpen(true)} />
          <ProjectGrid projects={filteredProjects} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-dashed border-steel-300 bg-white px-4 py-2 text-sm font-semibold text-steel-600 transition-colors hover:border-accent hover:text-accent"
            >
              + Add project
            </button>
          </div>
          <ProjectList projects={filteredProjects} />
        </div>
      )}
      <AddProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </AppShell>
  );
}
