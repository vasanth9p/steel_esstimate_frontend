import type { BomColumnDefinition, BomColumnKey } from "@/types/bom";

/** 18 core industrial BOM tracking fields */
export const CORE_BOM_COLUMNS: BomColumnDefinition[] = [
  { key: "main", label: "Main", color: "#2563eb", width: 72, core: true },
  { key: "category", label: "Category", color: "#7c3aed", width: 100, core: true },
  { key: "piecemark", label: "Piecemark", color: "#0891b2", width: 112, core: true },
  { key: "qty", label: "QTY", color: "#059669", width: 64, align: "right", core: true },
  {
    key: "sectionType",
    label: "Section Type",
    color: "#d97706",
    width: 108,
    core: true,
  },
  { key: "section", label: "Section", color: "#dc2626", width: 120, core: true },
  { key: "length", label: "Length", color: "#4f46e5", width: 88, core: true },
  { key: "grade", label: "Grade", color: "#0d9488", width: 72, core: true },
  {
    key: "laborCode",
    label: "Labor Code",
    color: "#ca8a04",
    width: 96,
    core: true,
  },
  { key: "weight", label: "Weight", color: "#64748b", width: 80, align: "right", core: true },
  { key: "camber", label: "Camber", color: "#db2777", width: 80, core: true },
  { key: "cope", label: "Cope", color: "#ea580c", width: 72, core: true },
  { key: "hole", label: "Hole", color: "#16a34a", width: 88, core: true },
  {
    key: "weldStud",
    label: "Weld Stud",
    color: "#9333ea",
    width: 88,
    align: "right",
    core: true,
  },
  { key: "status", label: "Status", color: "#0369a1", width: 108, core: true },
  {
    key: "sequence",
    label: "Sequence",
    color: "#b45309",
    width: 88,
    align: "right",
    core: true,
  },
  { key: "dcrLeft", label: "DCR Left", color: "#be123c", width: 88, core: true },
  { key: "dcrRight", label: "DCR Right", color: "#be123c", width: 88, core: true },
];

/** Extended fields in the visibility configuration drawer */
export const EXTENDED_BOM_COLUMNS: BomColumnDefinition[] = [
  { key: "subNumber", label: "Sub Number", color: "#0284c7", width: 96, core: false },
  { key: "extraHours", label: "Extra Hours", color: "#a855f7", width: 96, align: "right", core: false },
  { key: "paint", label: "Paint", color: "#14b8a6", width: 80, core: false },
  { key: "pageSheet", label: "Page/Sheet", color: "#6366f1", width: 100, core: false },
  { key: "ocrLeft", label: "OCR Left", color: "#e11d48", width: 88, core: false },
  { key: "ocrRight", label: "OCR Right", color: "#e11d48", width: 88, core: false },
];

export const ALL_BOM_COLUMNS: BomColumnDefinition[] = [
  ...CORE_BOM_COLUMNS,
  ...EXTENDED_BOM_COLUMNS,
];

export const DEFAULT_COLUMN_VISIBILITY: Record<BomColumnKey, boolean> =
  ALL_BOM_COLUMNS.reduce(
    (acc, col) => {
      acc[col.key] = col.core || ["subNumber", "pageSheet"].includes(col.key);
      return acc;
    },
    {} as Record<BomColumnKey, boolean>
  );

export const BOM_ROW_HEIGHT = 40;

export const BOM_STATUS_LABELS: Record<string, string> = {
  released: "Released",
  "in-review": "In Review",
  fabrication: "Fabrication",
  hold: "Hold",
  shipped: "Shipped",
};
