import type { GenieInsightParagraph } from "@/types/config-pipeline";

export const MOCK_GENIE_INSIGHTS: GenieInsightParagraph[] = [
  {
    id: "insight-1",
    source: "Design method classifier",
    text: "The project's drawings do not contain any LRFD or ASD references, so the design method is classified as none. Review General Notes and structural specifications before assigning connection design criteria.",
    confidence: 0.91,
  },
  {
    id: "insight-2",
    source: "General notes · Page 18",
    text: "General notes sheet (Page 18) explicitly references a Steel Special Moment Frame (SMF). Lateral system tagging should propagate to moment connection families in the connection strategy matrix.",
    confidence: 0.96,
  },
  {
    id: "insight-3",
    source: "Framing plan cross-reference",
    text: "Pages 9, 13, 15, 17, 20 consistently identify a buckling restrained braced frame (BRBF) along Grid Lines C–F. Brace-to-beam intersection nodes require BRBF-specific connection templates.",
    confidence: 0.94,
  },
  {
    id: "insight-4",
    source: "Beam reaction OCR sweep",
    text: "Plan reaction callouts were detected on 62% of beam schedules (Sheets S-201 through S-208). Remaining members lack end-force annotations — auto-calculate missings is recommended unless full manual override is intended.",
    confidence: 0.88,
  },
  {
    id: "insight-5",
    source: "Material grade harmonization",
    text: "Wide-flange schedules specify ASTM A992 Grade 50 with selective A572 Grade 50 substitutions at roof level. Grade mapping is consistent with Logic Core default shop routing tables.",
    confidence: 0.92,
  },
];
