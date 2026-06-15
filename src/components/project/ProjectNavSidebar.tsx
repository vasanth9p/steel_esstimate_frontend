"use client";

import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useProjectWorkspace } from "@/contexts/ProjectWorkspaceContext";
import { PdfPageThumbnail } from "./PdfPageThumbnail";

export function ProjectNavSidebar() {
  const [subTab, setSubTab] = useState<"pages" | "members">("pages");
  const { pages, hasPages, activePageId, setActivePageId, hasPdf } =
    useProjectWorkspace();

  return (
    <aside className="project-nav">
      <div className="project-nav__header">
        <span>Navigation</span>
        <button type="button" className="genie-icon-btn" aria-label="Collapse navigation">
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="project-nav__subtabs">
        <button
          type="button"
          className={`project-nav__subtab ${subTab === "pages" ? "is-active" : ""}`}
          onClick={() => setSubTab("pages")}
        >
          Pages
        </button>
        <button
          type="button"
          className={`project-nav__subtab ${subTab === "members" ? "is-active" : ""}`}
          onClick={() => setSubTab("members")}
        >
          Members
        </button>
      </div>

      <div className="project-nav__list scrollbar-thin">
        {subTab === "pages" ? (
          !hasPages ? (
            <div className="project-nav-empty">
              <p>No pages yet</p>
              <p className="project-nav-empty__hint">
                Create a project with a PDF upload to populate drawing pages here.
              </p>
            </div>
          ) : (
            pages.map((page) => (
              <div
                key={page.id}
                className={`project-page-card ${
                  activePageId === page.id ? "is-active" : ""
                }`}
                onClick={() => setActivePageId(page.id)}
                onKeyDown={(e) => e.key === "Enter" && setActivePageId(page.id)}
                role="button"
                tabIndex={0}
              >
                <p className="project-page-card__title">{page.title}</p>
                <p className="project-page-card__sheet">{page.sheetNumber}</p>
                {hasPdf && page.hasPdf ? (
                  <PdfPageThumbnail pageIndex={page.pageIndex} />
                ) : (
                  <div className="project-page-card__placeholder">Blank page</div>
                )}
                <div className="project-page-card__badges">
                  <span className="project-page-badge project-page-badge--blue">
                    {page.workflowStatus}
                  </span>
                </div>
                <label className="project-page-field">
                  Bottom of Column
                  <input readOnly value={page.bottomOfColumn || "—"} />
                </label>
                <label className="project-page-field">
                  Scale
                  <input readOnly value={page.scale || "—"} />
                </label>
              </div>
            ))
          )
        ) : (
          <p className="project-nav-empty">Project members will appear here.</p>
        )}
      </div>
    </aside>
  );
}
