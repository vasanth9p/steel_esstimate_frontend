const DB_NAME = "steel-genie";
const DB_VERSION = 1;
const PDF_STORE = "project-pdfs";
const META_KEY = "steel-genie-workspaces";

export type WorkspaceMetaMap = Record<string, import("@/types/project-workspace").ProjectWorkspaceData>;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PDF_STORE)) {
        db.createObjectStore(PDF_STORE);
      }
    };
  });
}

export async function saveProjectPdf(
  projectId: string,
  file: File
): Promise<void> {
  const buffer = await file.arrayBuffer();
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, "readwrite");
    tx.objectStore(PDF_STORE).put(buffer, projectId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function loadProjectPdfBlob(projectId: string): Promise<Blob | null> {
  const db = await openDb();
  const buffer = await new Promise<ArrayBuffer | undefined>((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, "readonly");
    const req = tx.objectStore(PDF_STORE).get(projectId);
    req.onsuccess = () => resolve(req.result as ArrayBuffer | undefined);
    req.onerror = () => reject(req.error);
  });
  db.close();
  if (!buffer) return null;
  return new Blob([buffer], { type: "application/pdf" });
}

export function loadWorkspaceMeta(): WorkspaceMetaMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(META_KEY);
    return raw ? (JSON.parse(raw) as WorkspaceMetaMap) : {};
  } catch {
    return {};
  }
}

export function saveWorkspaceMeta(map: WorkspaceMetaMap): void {
  localStorage.setItem(META_KEY, JSON.stringify(map));
}

export function getWorkspaceMeta(projectId: string): import("@/types/project-workspace").ProjectWorkspaceData | null {
  return loadWorkspaceMeta()[projectId] ?? null;
}

export function setWorkspaceMeta(data: import("@/types/project-workspace").ProjectWorkspaceData): void {
  const map = loadWorkspaceMeta();
  map[data.projectId] = data;
  saveWorkspaceMeta(map);
}

export function removeWorkspaceMeta(projectId: string): void {
  const map = loadWorkspaceMeta();
  delete map[projectId];
  saveWorkspaceMeta(map);
}

export async function deleteProjectPdf(projectId: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, "readwrite");
    tx.objectStore(PDF_STORE).delete(projectId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function getPdfPageCount(file: File): Promise<number> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  return doc.numPages;
}

export function buildPagesFromPdf(
  projectId: string,
  fileName: string,
  pageCount: number,
  scale: string
): import("@/types/project-workspace").ProjectPageRecord[] {
  return Array.from({ length: pageCount }, (_, i) => {
    const index = i + 1;
    return {
      id: `${projectId}-page-${index}`,
      pageIndex: index,
      title: `Page ${index} | ${fileName.replace(/\.pdf$/i, "")}`,
      sheetNumber: `Sheet ${String(index).padStart(2, "0")}`,
      scale,
      bottomOfColumn: "",
      workflowStatus: "Estimating",
      hasPdf: true,
    };
  });
}

export function buildBlankPages(
  projectId: string,
  count: number,
  scale: string
): import("@/types/project-workspace").ProjectPageRecord[] {
  return Array.from({ length: count }, (_, i) => {
    const index = i + 1;
    return {
      id: `${projectId}-page-${index}`,
      pageIndex: index,
      title: `Page ${index}`,
      sheetNumber: `Sheet ${String(index).padStart(2, "0")}`,
      scale,
      bottomOfColumn: "",
      workflowStatus: "Estimating",
      hasPdf: false,
    };
  });
}
