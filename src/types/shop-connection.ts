/** Shop platform connection schemas (e.g. Tekla PowerFab) */

export type MemberLengthBasis = "Face to Face" | "End to End";

export type LaborCodeConnection = "Without Connection";

export interface RoutingSettings {
  applyLaborCodeRouting: boolean;
  laborCodeConnection: LaborCodeConnection;
  memberLengthBasis: MemberLengthBasis;
}

export interface ShapeMappingRow {
  id: string;
  crossSection: string;
  codeProfile: string;
}

export type StructuralCategoryId =
  | "beams"
  | "columns"
  | "vertical-braces"
  | "horizontal-braces"
  | "field-materials";

export interface StructuralCategory {
  id: StructuralCategoryId;
  label: string;
  shapeCount: number;
  mappings: ShapeMappingRow[];
}

export interface ShopConnectionConfig {
  platform: string;
  routing: RoutingSettings;
  categories: StructuralCategory[];
}
