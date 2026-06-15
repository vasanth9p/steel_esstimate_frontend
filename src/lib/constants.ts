import type {
  DesignStandard,
  PaperSize,
  ProjectStatus,
  Scale,
} from "@/types/project";

export const PROJECT_STATUSES: ProjectStatus[] = [
  "In Progress",
  "Submitted",
  "Won",
  "Lost",
  "No Bid",
  "Archived",
];

export const PAPER_SIZES: PaperSize[] = [
  "ARCH A",
  "ARCH B",
  "ARCH C",
  "ARCH D",
  "ARCH E (36 x 48 in)",
  "ARCH E1",
  "BIND ANSI",
];

export const SCALES: Scale[] = [
  `1/8" = 1'-0"`,
  `3/16" = 1'-0"`,
  `1/4" = 1'-0"`,
  `3/8" = 1'-0"`,
  `1/2" = 1'-0"`,
  `1" = 1'-0"`,
];

export const DESIGN_STANDARDS: DesignStandard[] = [
  "AISC (United States)",
  "CISC (Canada)",
];

export const STATUS_COLORS: Record<ProjectStatus, string> = {
  "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
  Submitted: "bg-amber-100 text-amber-800 border-amber-200",
  Won: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Lost: "bg-red-100 text-red-800 border-red-200",
  "No Bid": "bg-steel-100 text-steel-600 border-steel-200",
  Archived: "bg-steel-200 text-steel-700 border-steel-300",
};

export const NAV_ITEMS = [
  { label: "Projects", href: "/", icon: "LayoutGrid" as const },
  { label: "Analytics", href: "/analytics", icon: "BarChart3" as const },
  { label: "Library", href: "/library", icon: "BookOpen" as const },
  { label: "Team", href: "/team", icon: "Users" as const },
];
