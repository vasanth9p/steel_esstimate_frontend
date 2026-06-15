"use client";

import { useEffect, useState } from "react";
import { loadProjectPdfBlob } from "@/lib/project/project-storage";
import { useProjectWorkspace } from "@/contexts/ProjectWorkspaceContext";

export function PdfPageViewer() {
  const { projectId, activePage, hasPdf } = useProjectWorkspace();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasPdf) {
      setPdfUrl(null);
      return;
    }
    let revoked: string | null = null;
    loadProjectPdfBlob(projectId)
      .then((blob) => {
        if (!blob) {
          setError("PDF file not found for this project.");
          return;
        }
        const url = URL.createObjectURL(blob);
        revoked = url;
        setPdfUrl(url);
        setError(null);
      })
      .catch(() => setError("Could not load PDF."));
    return () => {
      if (revoked) URL.revokeObjectURL(revoked);
    };
  }, [projectId, hasPdf]);

  if (!hasPdf || !activePage?.hasPdf) {
    return (
      <div className="plans-empty">
        <p>No drawing uploaded for this page.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="plans-empty">
        <p>{error}</p>
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="plans-empty">
        <p>Loading PDF…</p>
      </div>
    );
  }

  const src = `${pdfUrl}#page=${activePage.pageIndex}&view=FitH`;

  return (
    <div className="plans-pdf-viewer">
      <iframe
        title={`PDF page ${activePage.pageIndex}`}
        src={src}
        className="plans-pdf-frame"
      />
    </div>
  );
}
