/** Logic Core blueprint CAD engine schemas */

export type CanvasTool =
  | "select"
  | "pan"
  | "measure"
  | "grid"
  | "slope"
  | "abbrev";

export type LayerId = "plan" | "grids" | "columns";

export type MemberCategory =
  | "column"
  | "beam"
  | "vertical-brace"
  | "horizontal-brace"
  | "joint"
  | "moment-connection";

export type LegendCategory =
  | "Columns"
  | "Beams"
  | "Joints"
  | "Moment Connections"
  | "Horizontal Braces";

export interface LayerVisibility {
  plan: boolean;
  grids: boolean;
  columns: boolean;
}

export interface LengthFilter {
  minFeet: number;
  maxFeet: number;
}

export interface LegendColorMap {
  category: LegendCategory;
  color: string;
  enabled: boolean;
}

export interface FeedbackLogEntry {
  id: string;
  message: string;
  timestamp: string;
}

export interface StructuralMember {
  id: string;
  category: MemberCategory;
  label: string;
  lengthFeet: number;
  /** SVG line from x1,y1 to x2,y2 in viewBox coords */
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sheetId: string;
}

export interface MeasurementOverlay {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
}

export interface TakeoffMetrics {
  columns: number;
  beams: number;
  verticalBraces: number;
  horizontalBraces: number;
  joints: number;
  momentConnections: number;
  defaultConnections: number;
  bolts: number;
  anchors: number;
  weldStuds: number;
  totalWeightTons: number;
  hrsPerTon: number;
}

export interface BlueprintSheet {
  id: string;
  name: string;
  sheetNumber: string;
}

export interface CadEngineState {
  activeSheetId: string;
  members: StructuralMember[];
  measurements: MeasurementOverlay[];
}
