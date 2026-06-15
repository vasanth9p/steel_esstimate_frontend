import type { CanvasTool, LegendCategory } from "@/types/cad-engine";

export const CANVAS_TOOLS: { id: CanvasTool; label: string; shortcut?: string }[] =
  [
    { id: "select", label: "Select", shortcut: "V" },
    { id: "pan", label: "Pan", shortcut: "H" },
    { id: "measure", label: "Measure", shortcut: "M" },
    { id: "grid", label: "Grid Lines", shortcut: "G" },
    { id: "slope", label: "Pitch / Slope", shortcut: "P" },
    { id: "abbrev", label: "Abbreviations", shortcut: "A" },
  ];

export const DEFAULT_LEGEND: {
  category: LegendCategory;
  color: string;
}[] = [
  { category: "Columns", color: "#dc2626" },
  { category: "Beams", color: "#2563eb" },
  { category: "Joints", color: "#7c3aed" },
  { category: "Moment Connections", color: "#ea580c" },
  { category: "Horizontal Braces", color: "#059669" },
];

export const MEMBER_CATEGORY_COLORS: Record<string, string> = {
  column: "#dc2626",
  beam: "#2563eb",
  "vertical-brace": "#0891b2",
  "horizontal-brace": "#059669",
  joint: "#7c3aed",
  "moment-connection": "#ea580c",
};

export const ABBREVIATIONS: { code: string; meaning: string }[] = [
  { code: "COL", meaning: "Column" },
  { code: "BM", meaning: "Beam" },
  { code: "VB", meaning: "Vertical Brace" },
  { code: "HB", meaning: "Horizontal Brace" },
  { code: "MC", meaning: "Moment Connection" },
  { code: "W", meaning: "Wide Flange" },
  { code: "HSS", meaning: "Hollow Structural Section" },
  { code: "PL", meaning: "Plate" },
];

export const VIEWBOX = { width: 1200, height: 900 };
