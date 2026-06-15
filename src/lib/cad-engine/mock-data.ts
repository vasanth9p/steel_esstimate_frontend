import type {
  BlueprintSheet,
  FeedbackLogEntry,
  StructuralMember,
  TakeoffMetrics,
} from "@/types/cad-engine";

export const MOCK_SHEETS: BlueprintSheet[] = [
  { id: "s1", name: "Foundation & Level 1", sheetNumber: "S-101" },
  { id: "s2", name: "Level 2 Framing", sheetNumber: "S-102" },
  { id: "s3", name: "Roof Framing", sheetNumber: "S-103" },
];

export const MOCK_MEMBERS: StructuralMember[] = [
  { id: "m1", category: "column", label: "W14×74", lengthFeet: 18, x1: 180, y1: 620, x2: 180, y2: 380, sheetId: "s1" },
  { id: "m2", category: "column", label: "W14×74", lengthFeet: 18, x1: 520, y1: 620, x2: 520, y2: 380, sheetId: "s1" },
  { id: "m3", category: "column", label: "W12×65", lengthFeet: 16, x1: 860, y1: 620, x2: 860, y2: 420, sheetId: "s1" },
  { id: "m4", category: "beam", label: "W21×44", lengthFeet: 22, x1: 180, y1: 380, x2: 860, y2: 380, sheetId: "s1" },
  { id: "m5", category: "beam", label: "W18×35", lengthFeet: 14, x1: 180, y1: 520, x2: 520, y2: 520, sheetId: "s1" },
  { id: "m6", category: "beam", label: "W16×31", lengthFeet: 12, x1: 520, y1: 520, x2: 860, y2: 520, sheetId: "s1" },
  { id: "m7", category: "vertical-brace", label: "L4×4×¼", lengthFeet: 15, x1: 180, y1: 620, x2: 350, y2: 450, sheetId: "s1" },
  { id: "m8", category: "vertical-brace", label: "L4×4×¼", lengthFeet: 15, x1: 690, y1: 620, x2: 860, y2: 450, sheetId: "s1" },
  { id: "m9", category: "horizontal-brace", label: "HSS4×4×¼", lengthFeet: 11, x1: 350, y1: 450, x2: 690, y2: 450, sheetId: "s1" },
  { id: "m10", category: "horizontal-brace", label: "WT7×15", lengthFeet: 13, x1: 350, y1: 300, x2: 690, y2: 300, sheetId: "s1" },
  { id: "m11", category: "joint", label: "B-1", lengthFeet: 0, x1: 178, y1: 378, x2: 182, y2: 382, sheetId: "s1" },
  { id: "m12", category: "moment-connection", label: "MC-1", lengthFeet: 0, x1: 518, y1: 378, x2: 522, y2: 382, sheetId: "s1" },
  { id: "m13", category: "beam", label: "W24×55", lengthFeet: 19, x1: 200, y1: 400, x2: 800, y2: 400, sheetId: "s2" },
  { id: "m14", category: "column", label: "W10×49", lengthFeet: 17, x1: 400, y1: 600, x2: 400, y2: 350, sheetId: "s2" },
];

export const MOCK_FEEDBACK: FeedbackLogEntry[] = [
  { id: "f1", message: "Column W14×74 at grid B-2 flagged for review", timestamp: "2024-05-20T10:15:00Z" },
  { id: "f2", message: "Brace length adjusted to 15′-0″", timestamp: "2024-05-20T11:22:00Z" },
  { id: "f3", message: "Moment connection MC-1 verified", timestamp: "2024-05-20T14:05:00Z" },
];

export function computeTakeoffMetrics(
  members: StructuralMember[],
  sheetId?: string
): TakeoffMetrics {
  const filtered = sheetId
    ? members.filter((m) => m.sheetId === sheetId)
    : members;

  const count = (cat: StructuralMember["category"]) =>
    filtered.filter((m) => m.category === cat).length;

  const totalLength = filtered.reduce((s, m) => s + m.lengthFeet, 0);
  const weightFactor = 0.42; // mock tons per member-foot aggregate

  return {
    columns: count("column"),
    beams: count("beam"),
    verticalBraces: count("vertical-brace"),
    horizontalBraces: count("horizontal-brace"),
    joints: count("joint"),
    momentConnections: count("moment-connection"),
    defaultConnections: Math.max(2, Math.floor(filtered.length * 0.3)),
    bolts: filtered.length * 8,
    anchors: count("column") * 4,
    weldStuds: count("beam") * 12,
    totalWeightTons: Math.round(totalLength * weightFactor * 10) / 10,
    hrsPerTon: 4.2,
  };
}
