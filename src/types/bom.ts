export type BomColumnKey =
  | "main"
  | "category"
  | "piecemark"
  | "qty"
  | "sectionType"
  | "section"
  | "length"
  | "grade"
  | "laborCode"
  | "weight"
  | "camber"
  | "cope"
  | "hole"
  | "weldStud"
  | "status"
  | "sequence"
  | "dcrLeft"
  | "dcrRight"
  | "subNumber"
  | "extraHours"
  | "paint"
  | "pageSheet"
  | "ocrLeft"
  | "ocrRight";

export type BomStatus =
  | "released"
  | "in-review"
  | "fabrication"
  | "hold"
  | "shipped";

export interface BomLineItem {
  id: string;
  main: string;
  category: string;
  piecemark: string;
  qty: number;
  sectionType: string;
  section: string;
  length: string;
  grade: string;
  laborCode: string;
  weight: number;
  camber: string;
  cope: string;
  hole: string;
  weldStud: number;
  status: BomStatus;
  sequence: number;
  dcrLeft: string;
  dcrRight: string;
  subNumber: string;
  extraHours: number;
  paint: string;
  pageSheet: string;
  ocrLeft: string;
  ocrRight: string;
}

export interface BomColumnDefinition {
  key: BomColumnKey;
  label: string;
  color: string;
  width: number;
  align?: "left" | "right" | "center";
  core: boolean;
}

export type BomColumnVisibility = Record<BomColumnKey, boolean>;

export type BomCustomField = {
  id: string;
  name: string;
  visible: boolean;
};
