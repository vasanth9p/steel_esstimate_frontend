export const PROJECT_TABS = [
  { id: "bom", label: "BOM" },
  { id: "plans", label: "Plans" },
  { id: "columns", label: "Columns" },
  { id: "braces", label: "Braces" },
  { id: "config", label: "Config" },
] as const;

export const DEFAULT_PROJECT_TAB = "bom" as const;

export type ProjectTabId = (typeof PROJECT_TABS)[number]["id"];
