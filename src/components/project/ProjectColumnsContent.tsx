"use client";

import { ProjectEmptyPanel } from "@/components/project/ProjectEmptyPanel";

export function ProjectColumnsContent() {
  return (
    <ProjectEmptyPanel
      title="No column data"
      description="Column planning will populate after project drawings are uploaded and processed."
    />
  );
}
