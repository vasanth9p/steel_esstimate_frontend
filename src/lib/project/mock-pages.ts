export interface ProjectPage {
  id: string;
  title: string;
  sheetNumber: string;
  status: "Built" | "Estimating" | "Foundation";
  bottomOfColumn: string;
  scale: string;
  workflowStatus: string;
}

export const MOCK_PROJECT_PAGES: ProjectPage[] = [
  {
    id: "p9",
    title: "Page 9 | Oceanside -4...",
    sheetNumber: "Sheet FRZ-323-S2-1001",
    status: "Built",
    bottomOfColumn: "-1'-4\"",
    scale: `1/8" = 1'-0"`,
    workflowStatus: "Estimating",
  },
  {
    id: "p10",
    title: "Page 10 | Foundation...",
    sheetNumber: "Sheet FRZ-323-S2-1002",
    status: "Estimating",
    bottomOfColumn: "-2'-0\"",
    scale: `1/4" = 1'-0"`,
    workflowStatus: "Foundation",
  },
  {
    id: "p11",
    title: "Page 11 | Roof Framing",
    sheetNumber: "Sheet FRZ-323-S2-1003",
    status: "Estimating",
    bottomOfColumn: "—",
    scale: `3/16" = 1'-0"`,
    workflowStatus: "Estimating",
  },
];

export const PROJECT_SUMMARY = {
  column: 20,
  beam: 87,
  verticalBrace: 0,
  horizontalBrace: 0,
  joists: 0,
  momentConnection: 0,
  defaultConnection: 162,
  bolt: 2171,
  camber: 17,
  anchor: 80,
  weldStuds: 0,
  totalWeightTons: 36.28,
  hrsPerTon: "WIP",
};
