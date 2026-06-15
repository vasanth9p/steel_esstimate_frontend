/** Structural column assembly planning schemas */

export type JointMethodology = "Welded" | "Bolted" | "Field Weld";

export interface ColumnGroup {
  id: string;
  label: string;
  isSelected?: boolean;
  jointMethodology: JointMethodology;
  elevationTicks: string[];
  basePlate: string;
  anchors: string;
  columnIds: string[];
  /** Cross-section profile label for drawing annotation */
  profileLabel: string;
  /** Optional W-shape depth/width hints for SVG proportions */
  sectionDepth: number;
  sectionWidth: number;
  basePlateWidth: number;
  basePlateDepth: number;
}

export interface ColumnPlanningState {
  groups: ColumnGroup[];
  activeGroupId: string;
}
