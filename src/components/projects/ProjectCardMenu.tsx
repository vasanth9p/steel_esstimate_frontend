"use client";

import { MoreHorizontal, Pencil, Share2, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useProjectStore } from "@/contexts/ProjectStoreContext";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { Project } from "@/types/project";
import { ShareColleagueModal } from "./ShareColleagueModal";

interface ProjectCardMenuProps {
  project: Project;
  dark?: boolean;
}

export function ProjectCardMenu({ project, dark }: ProjectCardMenuProps) {
  const { deleteProject } = useProjectStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => {
    setMenuOpen(false);
    setShareOpen(false);
  }, menuOpen || shareOpen);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const displayName = project.cardTitle ?? project.title;
    const confirmed = window.confirm(
      `Delete "${displayName}"? This cannot be undone.`
    );
    if (!confirmed) return;

    setDeleting(true);
    try {
      await deleteProject(project.id);
      setMenuOpen(false);
    } catch {
      window.alert("Could not delete project. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div ref={ref} className="relative" onClick={(e) => e.preventDefault()}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setMenuOpen((o) => !o);
          setShareOpen(false);
        }}
        className={
          dark
            ? "genie-icon-btn"
            : "rounded-md p-1.5 text-steel-400 transition-colors hover:bg-steel-100 hover:text-steel-600"
        }
        aria-label="Project actions"
        aria-expanded={menuOpen}
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {menuOpen && !shareOpen && (
        <div
          className="absolute right-0 top-full z-40 mt-1 w-40 overflow-hidden rounded-lg border border-steel-200 bg-white py-1 shadow-lg"
          role="menu"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-steel-700 hover:bg-steel-50"
          >
            <Pencil className="h-4 w-4" />
            Update
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setShareOpen(true);
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-steel-700 hover:bg-steel-50"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={deleting}
            onClick={handleDelete}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      )}

      {shareOpen && (
        <ShareColleagueModal
          projectTitle={project.title}
          onClose={() => {
            setShareOpen(false);
            setMenuOpen(false);
          }}
        />
      )}
    </div>
  );
}
