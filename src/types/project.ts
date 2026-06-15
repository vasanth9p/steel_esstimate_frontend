export type ProjectStatus =
  | "In Progress"
  | "Submitted"
  | "Won"
  | "Lost"
  | "No Bid"
  | "Archived";

export type ViewLayout = "grid" | "list";

export type ProjectCategory = "mine" | "company" | "example";

export type ProjectsTab = "mine" | "company" | "examples";

export type PaperSize =
  | "ARCH A"
  | "ARCH B"
  | "ARCH C"
  | "ARCH D"
  | "ARCH E (36 x 48 in)"
  | "ARCH E1"
  | "BIND ANSI";

export type Scale =
  | `1/8" = 1'-0"`
  | `3/16" = 1'-0"`
  | `1/4" = 1'-0"`
  | `3/8" = 1'-0"`
  | `1/2" = 1'-0"`
  | `1" = 1'-0"`;

export type DesignStandard = "AISC (United States)" | "CISC (Canada)";

export type UnitSystem = "Imperial" | "Metric";

export interface Project {
  id: string;
  number: string;
  title: string;
  /** Short label on project cards */
  cardTitle?: string;
  status: ProjectStatus;
  category: ProjectCategory;
  location: string;
  bidDue: string | null;
  mainItems: number;
  totalItems: number;
  weightTons: number;
  createdAt: string;
  updatedAt: string;
}

export interface Colleague {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface BlankProjectForm {
  paperSize: PaperSize;
  scale: Scale;
  pages: number;
  name: string;
  projectNumber: string;
  status: ProjectStatus;
  designStandard: DesignStandard;
  unitSystem: UnitSystem;
  location: string;
  analyticsOptIn: boolean;
}
