"use client";

import { useCallback, useRef, useState } from "react";
import { MEMBER_CATEGORY_COLORS, VIEWBOX } from "@/lib/cad-engine/constants";
import type {
  CanvasTool,
  LayerVisibility,
  LengthFilter,
  StructuralMember,
} from "@/types/cad-engine";

interface BlueprintViewportProps {
  activeTool: CanvasTool;
  members: StructuralMember[];
  layers: LayerVisibility;
  lengthFilter: LengthFilter;
  selectedMemberId: string | null;
  onSelectMember: (id: string | null) => void;
  sheetLabel: string;
  sheetNumber: string;
}

export function BlueprintViewport({
  activeTool,
  members,
  layers,
  lengthFilter,
  selectedMemberId,
  onSelectMember,
  sheetLabel,
  sheetNumber,
}: BlueprintViewportProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const minFeet = Math.min(lengthFilter.minFeet, lengthFilter.maxFeet);
  const maxFeet = Math.max(lengthFilter.minFeet, lengthFilter.maxFeet);

  const visibleMembers = members.filter((m) => {
    if (m.category === "column" && !layers.columns) return false;
    if (m.lengthFeet > 0 && (m.lengthFeet < minFeet || m.lengthFeet > maxFeet)) {
      return false;
    }
    return true;
  });

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.min(3, Math.max(0.5, z - e.deltaY * 0.001)));
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent) => {
    if (activeTool !== "pan") return;
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    stageRef.current?.setPointerCapture(e.pointerId);
  };

  const handleStagePointerMove = (e: React.PointerEvent) => {
    if (!isPanning) return;
    setPan({
      x: panStart.current.panX + (e.clientX - panStart.current.x),
      y: panStart.current.panY + (e.clientY - panStart.current.y),
    });
  };

  const handleStagePointerUp = () => setIsPanning(false);

  const getMemberColor = (m: StructuralMember) =>
    MEMBER_CATEGORY_COLORS[m.category] ?? "#64748b";

  const isPointMember = (m: StructuralMember) =>
    m.category === "joint" || m.category === "moment-connection";

  const handleMemberClick = (
    e: React.MouseEvent,
    memberId: string
  ) => {
    if (activeTool !== "select") return;
    e.stopPropagation();
    onSelectMember(memberId);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        backgroundColor: "#1a2332",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          padding: "8px 16px",
          borderBottom: "1px solid #475668",
          backgroundColor: "#2c343f",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#a8b5c4",
            }}
          >
            Logic Core · Blueprint Execution Canvas
          </p>
          <p
            style={{
              margin: "2px 0 0",
              fontSize: "14px",
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            {sheetNumber} — {sheetLabel}
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px", fontSize: "12px", color: "#a8b5c4" }}>
          <span>Zoom {Math.round(zoom * 100)}%</span>
          <span
            style={{
              padding: "2px 8px",
              borderRadius: "4px",
              background: "#323c48",
              textTransform: "capitalize",
            }}
          >
            {activeTool}
          </span>
        </div>
      </div>

      <div
        ref={stageRef}
        onWheel={handleWheel}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerLeave={handleStagePointerUp}
        onClick={() => activeTool === "select" && onSelectMember(null)}
        style={{
          position: "relative",
          flex: 1,
          minHeight: "400px",
          overflow: "hidden",
          cursor: activeTool === "pan" ? (isPanning ? "grabbing" : "grab") : "default",
          backgroundColor: "#15202b",
        }}
      >
        {/* Pan/zoom wrapper — CSS transform on div, not SVG */}
        <div
          style={{
            position: "absolute",
            inset: "16px",
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
            transition: isPanning ? "none" : undefined,
          }}
        >
          {/* Blueprint paper */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#e8eef4",
              border: "1px solid #94a3b8",
              borderRadius: "2px",
              backgroundImage: `
                linear-gradient(rgba(37,99,235,0.07) 1px, transparent 1px),
                linear-gradient(90deg, rgba(37,99,235,0.07) 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px",
              boxShadow: "inset 0 2px 12px rgba(0,0,0,0.06)",
            }}
          />

          <svg
            viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            style={{
              position: "absolute",
              inset: 0,
              display: "block",
            }}
          >
            {layers.plan && (
              <g opacity={0.95}>
                <rect
                  x={40}
                  y={40}
                  width={320}
                  height={80}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth={1}
                  strokeDasharray="4 2"
                />
                <text x={52} y={68} fill="#475569" fontSize={14} fontWeight="bold">
                  LOGIC CORE ENGINEERING
                </text>
                <text x={52} y={88} fill="#64748b" fontSize={11}>
                  Structural Framing Plan — {sheetNumber}
                </text>
                <text x={52} y={108} fill="#94a3b8" fontSize={10}>
                  Scale: 1/4&quot; = 1&apos;-0&quot;
                </text>
              </g>
            )}

            {layers.grids && (
              <g stroke="#60a5fa" strokeWidth={0.75} opacity={0.45}>
                {[120, 280, 440, 600, 760, 920, 1080].map((x) => (
                  <line key={`gv-${x}`} x1={x} y1={200} x2={x} y2={700} />
                ))}
                {[240, 360, 480, 600].map((y) => (
                  <line key={`gh-${y}`} x1={100} y1={y} x2={1100} y2={y} />
                ))}
                {["A", "B", "C", "D", "E", "F", "G"].map((label, i) => (
                  <text
                    key={label}
                    x={108 + i * 160}
                    y={215}
                    fill="#2563eb"
                    fontSize={12}
                    fontWeight="bold"
                  >
                    {label}
                  </text>
                ))}
              </g>
            )}

            {visibleMembers.map((member) => {
              const selected = selectedMemberId === member.id;
              const color = getMemberColor(member);
              const cursor = activeTool === "select" ? "pointer" : "default";

              if (isPointMember(member)) {
                const cx = (member.x1 + member.x2) / 2;
                const cy = (member.y1 + member.y2) / 2;
                return (
                  <g
                    key={member.id}
                    style={{ cursor }}
                    onClick={(e) => handleMemberClick(e, member.id)}
                  >
                    {selected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={14}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="4 2"
                      />
                    )}
                    <rect
                      x={member.x1 - 6}
                      y={member.y1 - 6}
                      width={12}
                      height={12}
                      fill={color}
                      stroke={selected ? "#f59e0b" : "#ffffff"}
                      strokeWidth={selected ? 2 : 1}
                      transform={`rotate(45 ${cx} ${cy})`}
                    />
                  </g>
                );
              }

              const dx = member.x2 - member.x1;
              const dy = member.y2 - member.y1;
              const len = Math.hypot(dx, dy) || 1;
              const nx = (-dy / len) * 12;
              const ny = (dx / len) * 12;
              const mx = (member.x1 + member.x2) / 2;
              const my = (member.y1 + member.y2) / 2;

              return (
                <g
                  key={member.id}
                  style={{ cursor }}
                  onClick={(e) => handleMemberClick(e, member.id)}
                >
                  {selected && (
                    <rect
                      x={Math.min(member.x1, member.x2) - 12}
                      y={Math.min(member.y1, member.y2) - 12}
                      width={Math.abs(dx) + 24}
                      height={Math.abs(dy) + 24}
                      fill="rgba(251,191,36,0.1)"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="6 3"
                      rx={4}
                    />
                  )}
                  <line
                    x1={member.x1}
                    y1={member.y1}
                    x2={member.x2}
                    y2={member.y2}
                    stroke={color}
                    strokeWidth={selected ? 6 : 4}
                    strokeLinecap="round"
                  />
                  {member.lengthFeet > 0 && (
                    <g opacity={0.9}>
                      <line
                        x1={member.x1 + nx}
                        y1={member.y1 + ny}
                        x2={member.x2 + nx}
                        y2={member.y2 + ny}
                        stroke="#475569"
                        strokeWidth={1}
                      />
                      <text
                        x={mx + nx * 1.5}
                        y={my + ny * 1.5}
                        fill="#1e293b"
                        fontSize={11}
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {member.lengthFeet}&apos;-0&quot;
                      </text>
                    </g>
                  )}
                  {selected && (
                    <text
                      x={mx}
                      y={my - 20}
                      fill="#b45309"
                      fontSize={12}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {member.label}
                    </text>
                  )}
                </g>
              );
            })}

            {activeTool === "slope" && (
              <g opacity={0.7}>
                <line
                  x1={200}
                  y1={650}
                  x2={400}
                  y2={550}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="8 4"
                />
                <text x={310} y={590} fill="#b45309" fontSize={12}>
                  3:12 pitch
                </text>
              </g>
            )}

            {activeTool === "measure" && (
              <circle
                cx={600}
                cy={450}
                r={40}
                fill="rgba(37,99,235,0.08)"
                stroke="#2563eb"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
            )}
          </svg>
        </div>

        {visibleMembers.length === 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <p
              style={{
                padding: "12px 20px",
                borderRadius: "8px",
                background: "rgba(44,52,63,0.9)",
                color: "#e8ecf0",
                fontSize: "14px",
              }}
            >
              No members in view — adjust layer filters or length range
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
