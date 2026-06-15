"use client";

import { PdfPageViewer } from "./PdfPageViewer";
import { useProjectWorkspace } from "@/contexts/ProjectWorkspaceContext";

export function PlansWorkspaceView() {
  const { hasPages, hasPdf } = useProjectWorkspace();

  if (!hasPages) {
    return (
      <div className="plans-empty plans-empty--center">
        <h3>No plans loaded</h3>
        <p>
          This project has no drawing pages. Upload a PDF when creating a project to
          view sheets here.
        </p>
      </div>
    );
  }

  if (!hasPdf) {
    return (
      <div className="plans-empty plans-empty--center">
        <h3>Blank project pages</h3>
        <p>
          Page slots were created but no PDF was attached. Upload a drawing set to
          preview sheets in this workspace.
        </p>
      </div>
    );
  }

  return (
    <div className="plans-workspace-inner">
      <PdfPageViewer />
    </div>
  );
}
