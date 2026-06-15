export type ProjectSource = "upload" | "blank";

export interface ProjectPageRecord {
  id: string;
  pageIndex: number;
  title: string;
  sheetNumber: string;
  scale: string;
  bottomOfColumn: string;
  workflowStatus: string;
  /** True when page maps to a PDF sheet */
  hasPdf: boolean;
}

export interface ProjectWorkspaceData {
  projectId: string;
  source: ProjectSource;
  pdfFileName: string | null;
  pages: ProjectPageRecord[];
}

export const EMPTY_SUMMARY = {
  column: 0,
  beam: 0,
  verticalBrace: 0,
  horizontalBrace: 0,
  joists: 0,
  momentConnection: 0,
  defaultConnection: 0,
  bolt: 0,
  camber: 0,
  anchor: 0,
  weldStuds: 0,
  totalWeightTons: 0,
  hrsPerTon: "—",
};
