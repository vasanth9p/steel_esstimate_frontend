export type DesignMethod = "asd" | "lrfd";

export type BeamReactionMethod =
  | "plan-auto"
  | "ignore-auto"
  | "plan-only";

export interface GenieInsightParagraph {
  id: string;
  source: string;
  text: string;
  confidence?: number;
}

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  description: string;
  default?: boolean;
}

export interface ConfigPipelineState {
  designMethod: DesignMethod;
  beamReactionMethod: BeamReactionMethod;
}
