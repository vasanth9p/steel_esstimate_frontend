import type {
  BeamReactionMethod,
  DesignMethod,
  RadioOption,
} from "@/types/config-pipeline";

export const DESIGN_METHOD_OPTIONS: RadioOption<DesignMethod>[] = [
  {
    value: "asd",
    label: "ASD (Allowable Strength Design)",
    description:
      "Loads are not increased. Material strength is used directly. Simple and conservative approach. Common in some industrial projects.",
    default: true,
  },
  {
    value: "lrfd",
    label: "LRFD (Load and Resistance Factor Design)",
    description:
      "Loads are increased. Material strength is reduced for safety. Modern and optimized method. Used in most new steel design projects.",
  },
];

export const BEAM_REACTION_OPTIONS: RadioOption<BeamReactionMethod>[] = [
  {
    value: "plan-auto",
    label: "Use Plan Reactions • Auto-calculate missings",
    description:
      "If the drawings show beam forces, the program will use them. For the ones without any values, it will estimate them automatically.",
    default: true,
  },
  {
    value: "ignore-auto",
    label: "Ignore Plan Reactions • Auto-calculate all",
    description:
      "The program will ignore the drawings and calculate all beam forces by itself.",
  },
  {
    value: "plan-only",
    label: "Use Plan Reactions Only",
    description:
      "The program will only use the values shown in drawings. If there's no data for a beam, it will leave it without a connection.",
  },
];
