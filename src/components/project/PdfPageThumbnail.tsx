"use client";

import { useEffect, useRef, useState } from "react";
import { loadProjectPdfBlob } from "@/lib/project/project-storage";
import { useProjectWorkspace } from "@/contexts/ProjectWorkspaceContext";

interface PdfPageThumbnailProps {
  pageIndex: number;
}

export function PdfPageThumbnail({ pageIndex }: PdfPageThumbnailProps) {
  const { projectId } = useProjectWorkspace();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function renderThumb() {
      try {
        const blob = await loadProjectPdfBlob(projectId);
        if (!blob || cancelled) return;
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
        const data = new Uint8Array(await blob.arrayBuffer());
        const doc = await pdfjs.getDocument({ data }).promise;
        const page = await doc.getPage(pageIndex);
        const viewport = page.getViewport({ scale: 0.2 });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    renderThumb();
    return () => {
      cancelled = true;
    };
  }, [projectId, pageIndex]);

  if (failed) {
    return <div className="project-page-card__placeholder">PDF page {pageIndex}</div>;
  }

  return (
    <div className="project-page-card__thumb-wrap">
      <canvas ref={canvasRef} className="project-page-card__thumb-canvas" />
    </div>
  );
}
