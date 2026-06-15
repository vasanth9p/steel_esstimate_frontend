import type { ColumnGroup } from "@/types/column-planning";

interface CrossSectionDrawingProps {
  group: ColumnGroup;
  highlighted?: boolean;
}

/**
 * Line-art W-shape column cross-section with base plate and anchor callouts.
 */
export function CrossSectionDrawing({
  group,
  highlighted = false,
}: CrossSectionDrawingProps) {
  const stroke = highlighted ? "#2563eb" : "#475568";
  const fillPlate = highlighted ? "#dbeafe" : "#e8ecf0";
  const fillWeb = highlighted ? "#f8fafc" : "#ffffff";

  const cx = 120;
  const cy = 100;
  const d = group.sectionDepth * 3.2;
  const w = group.sectionWidth * 3.2;
  const flange = d * 0.22;
  const bpW = group.basePlateWidth * 2.2;
  const bpD = group.basePlateDepth * 2.2;

  return (
    <svg
      viewBox="0 0 240 200"
      className="mx-auto w-full max-w-[240px]"
      aria-label={`Cross-section ${group.profileLabel}`}
    >
      {/* Base plate */}
      <rect
        x={cx - bpW / 2}
        y={cy + d / 2 + 8}
        width={bpW}
        height={bpD * 0.35}
        fill={fillPlate}
        stroke={stroke}
        strokeWidth={1.5}
      />

      {/* Anchor bolts (4 corners) */}
      {[
        { ax: cx - bpW / 2 + 10, ay: cy + d / 2 + 14 },
        { ax: cx + bpW / 2 - 10, ay: cy + d / 2 + 14 },
        { ax: cx - bpW / 2 + 10, ay: cy + d / 2 + bpD * 0.35 + 2 },
        { ax: cx + bpW / 2 - 10, ay: cy + d / 2 + bpD * 0.35 + 2 },
      ].map((a, i) => (
        <g key={i}>
          <circle cx={a.ax} cy={a.ay} r={4} fill="none" stroke={stroke} strokeWidth={1.2} />
          <circle cx={a.ax} cy={a.ay} r={1.5} fill={stroke} />
        </g>
      ))}

      {/* W-shape: top flange */}
      <rect
        x={cx - w / 2}
        y={cy - d / 2}
        width={w}
        height={flange}
        fill={fillWeb}
        stroke={stroke}
        strokeWidth={1.5}
      />
      {/* Web */}
      <rect
        x={cx - flange / 2}
        y={cy - d / 2 + flange}
        width={flange}
        height={d - 2 * flange}
        fill={fillWeb}
        stroke={stroke}
        strokeWidth={1.5}
      />
      {/* Bottom flange */}
      <rect
        x={cx - w / 2}
        y={cy + d / 2 - flange}
        width={w}
        height={flange}
        fill={fillWeb}
        stroke={stroke}
        strokeWidth={1.5}
      />

      {/* Weld symbol at column-base junction */}
      <path
        d={`M ${cx - 12} ${cy + d / 2 + 6} L ${cx - 6} ${cy + d / 2 + 10} L ${cx} ${cy + d / 2 + 6}`}
        fill="none"
        stroke={stroke}
        strokeWidth={1}
      />

      {/* Dimension tick — width */}
      <line
        x1={cx - w / 2}
        y1={cy - d / 2 - 14}
        x2={cx + w / 2}
        y2={cy - d / 2 - 14}
        stroke="#94a3b8"
        strokeWidth={0.75}
      />
      <line x1={cx - w / 2} y1={cy - d / 2 - 18} x2={cx - w / 2} y2={cy - d / 2 - 10} stroke="#94a3b8" strokeWidth={0.75} />
      <line x1={cx + w / 2} y1={cy - d / 2 - 18} x2={cx + w / 2} y2={cy - d / 2 - 10} stroke="#94a3b8" strokeWidth={0.75} />

      {/* Profile label */}
      <text
        x={cx}
        y={cy - d / 2 - 22}
        textAnchor="middle"
        fill={stroke}
        fontSize={11}
        fontWeight={600}
        fontFamily="ui-monospace, monospace"
      >
        {group.profileLabel}
      </text>

      {/* Elevation reference line (vertical) */}
      <line
        x1={cx + w / 2 + 28}
        y1={cy - d / 2}
        x2={cx + w / 2 + 28}
        y2={cy + d / 2 + 20}
        stroke="#94a3b8"
        strokeWidth={0.75}
        strokeDasharray="3 2"
      />
      <text x={cx + w / 2 + 32} y={cy} fill="#64748b" fontSize={8}>
        ↑ elev.
      </text>
    </svg>
  );
}
