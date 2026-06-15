import type { TakeoffMetrics } from "@/types/cad-engine";

interface CalculationsRailProps {
  projectMetrics: TakeoffMetrics;
  sheetMetrics: TakeoffMetrics;
  sheetLabel: string;
}

function MetricRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number | string;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.375rem 0",
      }}
    >
      <span style={{ fontSize: "0.75rem", color: "#7a8da3" }}>{label}</span>
      <span
        style={{
          fontSize: "0.875rem",
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          color: highlight ? "#2563eb" : "#2c343f",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function Scorecard({
  title,
  subtitle,
  metrics,
  variant,
}: {
  title: string;
  subtitle: string;
  metrics: TakeoffMetrics;
  variant: "project" | "sheet";
}) {
  return (
    <section
      className={`cad-scorecard ${variant === "project" ? "is-project" : ""}`}
    >
      <div style={{ marginBottom: "0.75rem", paddingBottom: "0.5rem", borderBottom: "1px solid #d1d9e2" }}>
        <h3 style={{ margin: 0, fontSize: "0.875rem", fontWeight: 700, color: "#2c343f" }}>
          {title}
        </h3>
        <p style={{ margin: "0.125rem 0 0", fontSize: "10px", color: "#7a8da3" }}>
          {subtitle}
        </p>
      </div>

      <p style={{ margin: "0 0 0.5rem", fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#7a8da3" }}>
        Structural Types
      </p>
      <MetricRow label="Columns" value={metrics.columns} />
      <MetricRow label="Beams" value={metrics.beams} />
      <MetricRow label="Vertical Braces" value={metrics.verticalBraces} />
      <MetricRow label="Horizontal Braces" value={metrics.horizontalBraces} />

      <p style={{ margin: "0.75rem 0 0.5rem", fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#7a8da3" }}>
        Connections
      </p>
      <MetricRow label="Joints" value={metrics.joints} />
      <MetricRow label="Moment Connections" value={metrics.momentConnections} />

      <p style={{ margin: "0.75rem 0 0.5rem", fontSize: "10px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#7a8da3" }}>
        Hardware
      </p>
      <MetricRow label="Default Connection" value={metrics.defaultConnections} />
      <MetricRow label="Bolts" value={metrics.bolts} />
      <MetricRow label="Anchors" value={metrics.anchors} />
      <MetricRow label="Weld Studs" value={metrics.weldStuds} />

      <div style={{ marginTop: "0.75rem", paddingTop: "0.75rem", borderTop: "1px solid #d1d9e2" }}>
        <MetricRow
          label="Total Weight (Tons)"
          value={metrics.totalWeightTons.toFixed(1)}
          highlight
        />
        <MetricRow
          label="Hrs / Ton"
          value={metrics.hrsPerTon.toFixed(1)}
          highlight
        />
      </div>
    </section>
  );
}

export function CalculationsRail({
  projectMetrics,
  sheetMetrics,
  sheetLabel,
}: CalculationsRailProps) {
  return (
    <aside
      className="cad-calc-rail"
      style={{
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        width: "18rem",
        height: "100%",
        borderLeft: "1px solid #d1d9e2",
        backgroundColor: "#f4f6f8",
        color: "#2c343f",
      }}
    >
      <div className="cad-calc-rail-header">
        <h2>Calculations</h2>
        <p>Takeoff Summary</p>
      </div>

      <div className="cad-calc-scroll">
        <Scorecard
          title="Project Summary"
          subtitle="All sheets — global structural inventory"
          metrics={projectMetrics}
          variant="project"
        />
        <Scorecard
          title="Sheet Summary"
          subtitle={`Active frame: ${sheetLabel}`}
          metrics={sheetMetrics}
          variant="sheet"
        />
      </div>
    </aside>
  );
}
