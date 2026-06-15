import type { BomLineItem, BomStatus } from "@/types/bom";

const MAINS = ["B1", "B2", "B3", "RF", "COL"];
const CATEGORIES = ["Beam", "Column", "Brace", "Joist", "Plate", "Channel"];
const SECTION_TYPES = ["W", "HSS", "C", "L", "WT", "PL"];
const SECTIONS = [
  "W14x30",
  "W12x26",
  "W10x22",
  "W8x18",
  "HSS6x6x1/4",
  "HSS8x8x3/8",
  "C10x15.3",
  "L4x4x1/2",
  "WT6x15",
  "PL3/8",
];
const GRADES = ["A992", "A572-50", "A36", "A500 Gr.B"];
const LABOR_CODES = ["F01", "F02", "F03", "W01", "P01", "E01"];
const CAMBERS = ["—", "3/4\"", "1\"", "1-1/2\"", "2\""];
const COPES = ["—", "Std", "Special", "Both Ends"];
const HOLES = ["—", "Std", "SSL", "SSL+SSL", "Field"];
const PAINTS = ["—", "Shop Primer", "Galv", "Urethane", "Intumescent"];
const DCR_VALUES = ["0.42", "0.58", "0.67", "0.71", "0.85", "0.91", "0.96", "—"];
const STATUSES: BomStatus[] = [
  "released",
  "in-review",
  "fabrication",
  "hold",
  "shipped",
];

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function piecemark(index: number): string {
  const prefix = pick(["B", "C", "BR", "J", "P"], index);
  return `${prefix}-${String(index + 1).padStart(4, "0")}`;
}

function lengthFeet(index: number): string {
  const feet = 8 + (index % 42);
  const inches = (index * 3) % 12;
  return inches === 0 ? `${feet}'-0"` : `${feet}'-${inches}"`;
}

export function generateMockBomRows(count: number): BomLineItem[] {
  return Array.from({ length: count }, (_, i) => {
    const qty = 1 + (i % 6);
    const weight = Math.round((120 + (i % 80) * 4.7 + qty * 12) * 10) / 10;
    const sheetNum = 1 + (i % 24);
    return {
      id: `bom-${i + 1}`,
      main: pick(MAINS, i),
      category: pick(CATEGORIES, i + 3),
      piecemark: piecemark(i),
      qty,
      sectionType: pick(SECTION_TYPES, i),
      section: pick(SECTIONS, i + 7),
      length: lengthFeet(i),
      grade: pick(GRADES, i),
      laborCode: pick(LABOR_CODES, i + 2),
      weight,
      camber: pick(CAMBERS, i),
      cope: pick(COPES, i + 1),
      hole: pick(HOLES, i),
      weldStud: i % 5 === 0 ? 0 : 2 + (i % 12),
      status: pick(STATUSES, i),
      sequence: 100 + i,
      dcrLeft: pick(DCR_VALUES, i),
      dcrRight: pick(DCR_VALUES, i + 4),
      subNumber: `SN-${String((i % 99) + 1).padStart(3, "0")}`,
      extraHours: i % 7 === 0 ? 1.5 + (i % 4) : 0,
      paint: pick(PAINTS, i),
      pageSheet: `S-${sheetNum.toString().padStart(2, "0")}`,
      ocrLeft: pick(DCR_VALUES, i + 2),
      ocrRight: pick(DCR_VALUES, i + 6),
    };
  });
}

export const MOCK_BOM_ROWS = generateMockBomRows(480);
