import { BOM_STATUS_LABELS } from "@/lib/bom/constants";
import type { BomStatus } from "@/types/bom";

const STATUS_STYLES: Record<
  BomStatus,
  { border: string; background: string; color: string }
> = {
  released: {
    border: "#a7f3d0",
    background: "#ecfdf5",
    color: "#065f46",
  },
  "in-review": {
    border: "#fde68a",
    background: "#fffbeb",
    color: "#92400e",
  },
  fabrication: {
    border: "#bfdbfe",
    background: "#eff6ff",
    color: "#1e40af",
  },
  hold: {
    border: "#fecdd3",
    background: "#fff1f2",
    color: "#9f1239",
  },
  shipped: {
    border: "#d1d9e2",
    background: "#e8ecf0",
    color: "#475668",
  },
};

interface BomStatusPillProps {
  status: BomStatus;
}

export function BomStatusPill({ status }: BomStatusPillProps) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className="bom-status-pill"
      style={{
        borderColor: style.border,
        backgroundColor: style.background,
        color: style.color,
      }}
    >
      {BOM_STATUS_LABELS[status] ?? status}
    </span>
  );
}
