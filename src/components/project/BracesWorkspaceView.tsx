"use client";

import { computeTakeoffMetrics, MOCK_MEMBERS } from "@/lib/cad-engine/mock-data";

export function BracesWorkspaceView() {
  const metrics = computeTakeoffMetrics(MOCK_MEMBERS);
  const verticalCount = metrics.verticalBraces ?? 0;
  const horizontalCount = metrics.horizontalBraces ?? 0;

  return (
    <div style={{ maxWidth: "48rem" }}>
      <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.25rem", fontWeight: 600, color: "var(--genie-text)" }}>
        Brace layout &amp; takeoff
      </h2>
      <p style={{ margin: "0 0 1.5rem", fontSize: "0.875rem", color: "var(--genie-text-muted)" }}>
        Buckling-restrained and conventional brace families detected from the active sheet set.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1rem",
        }}
      >
        <MetricCard label="Vertical braces" value={verticalCount} weight={2.1} />
        <MetricCard label="Horizontal braces" value={horizontalCount} weight={1.8} />
        <MetricCard label="BRBF intersections" value={12} weight={4.2} />
        <MetricCard label="Connection templates" value={8} weight={0} />
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  weight,
}: {
  label: string;
  value: number;
  weight: number;
}) {
  return (
    <div
      style={{
        borderRadius: "0.75rem",
        border: "1px solid var(--genie-border-subtle)",
        background: "var(--genie-surface)",
        padding: "1rem",
      }}
    >
      <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--genie-text-muted)" }}>{label}</p>
      <p style={{ margin: "0.25rem 0 0", fontSize: "1.5rem", fontWeight: 700 }}>{value}</p>
      {weight > 0 && (
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--genie-text-dim)" }}>
          {weight.toFixed(1)} tons
        </p>
      )}
    </div>
  );
}
