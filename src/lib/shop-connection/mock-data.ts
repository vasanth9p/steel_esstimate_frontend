import type { ShopConnectionConfig } from "@/types/shop-connection";

export const MOCK_SHOP_CONNECTION: ShopConnectionConfig = {
  platform: "Tekla PowerFab",
  routing: {
    applyLaborCodeRouting: false,
    laborCodeConnection: "Without Connection",
    memberLengthBasis: "Face to Face",
  },
  categories: [
    {
      id: "beams",
      label: "Beams",
      shapeCount: 5,
      mappings: [
        { id: "b1", crossSection: "W12×26", codeProfile: "W12X26" },
        { id: "b2", crossSection: "W14×30", codeProfile: "W14X30" },
        { id: "b3", crossSection: "W16×31", codeProfile: "W16X31" },
        { id: "b4", crossSection: "W18×35", codeProfile: "W18X35" },
        { id: "b5", crossSection: "W21×44", codeProfile: "W21X44" },
      ],
    },
    {
      id: "columns",
      label: "Columns",
      shapeCount: 3,
      mappings: [
        { id: "c1", crossSection: "W10×49", codeProfile: "W10X49_COL" },
        { id: "c2", crossSection: "W12×65", codeProfile: "W12X65_COL" },
        { id: "c3", crossSection: "W14×74", codeProfile: "W14X74_COL" },
      ],
    },
    {
      id: "vertical-braces",
      label: "Vertical Braces",
      shapeCount: 6,
      mappings: [
        { id: "vb1", crossSection: "L4×4×¼", codeProfile: "L4X4X025_VBR" },
        { id: "vb2", crossSection: "L5×5×⅜", codeProfile: "L5X5X0375_VBR" },
        { id: "vb3", crossSection: "HSS4×4×¼", codeProfile: "HSS4X4X025_VBR" },
        { id: "vb4", crossSection: "HSS5×5×⅜", codeProfile: "HSS5X5X0375_VBR" },
        { id: "vb5", crossSection: "WT7×15", codeProfile: "WT7X15_VBR" },
        { id: "vb6", crossSection: "2L4×4×¼", codeProfile: "2L4X4X025_VBR" },
      ],
    },
    {
      id: "horizontal-braces",
      label: "Horizontal Braces",
      shapeCount: 6,
      mappings: [
        { id: "hb1", crossSection: "L3×3×¼", codeProfile: "L3X3X025_HBR" },
        { id: "hb2", crossSection: "L4×4×¼", codeProfile: "L4X4X025_HBR" },
        { id: "hb3", crossSection: "HSS3×3×¼", codeProfile: "HSS3X3X025_HBR" },
        { id: "hb4", crossSection: "HSS4×4×¼", codeProfile: "HSS4X4X025_HBR" },
        { id: "hb5", crossSection: "WT5×9.5", codeProfile: "WT5X9_5_HBR" },
        { id: "hb6", crossSection: "2L3×3×¼", codeProfile: "2L3X3X025_HBR" },
      ],
    },
    {
      id: "field-materials",
      label: "Field Materials",
      shapeCount: 5,
      mappings: [
        { id: "fm1", crossSection: "PL ¾×6", codeProfile: "PL_075X6_FLD" },
        { id: "fm2", crossSection: "PL ½×8", codeProfile: "PL_050X8_FLD" },
        { id: "fm3", crossSection: "L3×3×¼", codeProfile: "L3X3X025_FLD" },
        { id: "fm4", crossSection: "HSS4×4×¼", codeProfile: "HSS4X4X025_FLD" },
        { id: "fm5", crossSection: "W8×10", codeProfile: "W8X10_FLD" },
      ],
    },
  ],
};
