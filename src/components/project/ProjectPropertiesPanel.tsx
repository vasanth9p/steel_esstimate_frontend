"use client";

import { ChevronDown, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useProjectWorkspace } from "@/contexts/ProjectWorkspaceContext";

export function ProjectPropertiesPanel() {
  const [sheetOpen, setSheetOpen] = useState(true);
  const { hasPdf, activePage } = useProjectWorkspace();

  return (
    <aside className="project-properties">
      <div className="project-properties__header">
        <span>Properties</span>
        <button type="button" className="genie-icon-btn" aria-label="Collapse properties">
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="project-properties__body scrollbar-thin">
        <button type="button" className="project-properties__summary-btn">
          Summary
        </button>

        {!hasPdf ? (
          <div className="project-nav-empty">
            <p>No takeoff data</p>
            <p className="project-nav-empty__hint">
              Properties populate after drawings are uploaded and processed.
            </p>
          </div>
        ) : (
          <div className="prop-section">
            <button
              type="button"
              className="prop-section__title prop-section__toggle"
              onClick={() => setSheetOpen((o) => !o)}
            >
              Active Sheet
              {activePage ? ` · ${activePage.sheetNumber}` : ""}
              <ChevronDown
                className="h-3.5 w-3.5"
                style={{ transform: sheetOpen ? "rotate(180deg)" : undefined }}
              />
            </button>
            {sheetOpen && activePage && (
              <>
                <PropRow label="Page" value={activePage.title} />
                <PropRow label="Scale" value={activePage.scale || "—"} />
                <PropRow label="Bottom of Column" value={activePage.bottomOfColumn || "—"} />
                <PropRow label="Status" value={activePage.workflowStatus} />
              </>
            )}
            <p className="project-nav-empty__hint" style={{ marginTop: "1rem" }}>
              Quantities appear after AI processing completes.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

function PropRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="prop-row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
