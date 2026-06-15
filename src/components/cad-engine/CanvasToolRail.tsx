"use client";

import {
  BookOpen,
  Eraser,
  Hand,
  History,
  Layers,
  MousePointer2,
  Palette,
  Ruler,
  Grid3x3,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { ABBREVIATIONS, CANVAS_TOOLS } from "@/lib/cad-engine/constants";
import type {
  CanvasTool,
  FeedbackLogEntry,
  LayerVisibility,
  LegendColorMap,
  LengthFilter,
} from "@/types/cad-engine";

const toolIcons: Record<CanvasTool, typeof MousePointer2> = {
  select: MousePointer2,
  pan: Hand,
  measure: Ruler,
  grid: Grid3x3,
  slope: TrendingUp,
  abbrev: BookOpen,
};

interface CanvasToolRailProps {
  activeTool: CanvasTool;
  onToolChange: (tool: CanvasTool) => void;
  layers: LayerVisibility;
  onLayersChange: (layers: LayerVisibility) => void;
  lengthFilter: LengthFilter;
  onLengthFilterChange: (filter: LengthFilter) => void;
  legend: LegendColorMap[];
  onLegendChange: (legend: LegendColorMap[]) => void;
  feedbackLog: FeedbackLogEntry[];
  onClearFeedbacks: () => void;
}

export function CanvasToolRail({
  activeTool,
  onToolChange,
  layers,
  onLayersChange,
  lengthFilter,
  onLengthFilterChange,
  legend,
  onLegendChange,
  feedbackLog,
  onClearFeedbacks,
}: CanvasToolRailProps) {
  const [layersOpen, setLayersOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [abbrevOpen, setAbbrevOpen] = useState(false);

  return (
    <aside
      className="cad-tool-rail"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        width: "4.5rem",
        backgroundColor: "#2c343f",
        borderRight: "1px solid #475668",
        height: "100%",
      }}
    >
      <div className="cad-tool-rail-tools">
        {CANVAS_TOOLS.map((tool) => {
          const Icon = toolIcons[tool.id];
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              title={`${tool.label}${tool.shortcut ? ` (${tool.shortcut})` : ""}`}
              onClick={() => {
                onToolChange(tool.id);
                if (tool.id === "abbrev") setAbbrevOpen((o) => !o);
              }}
              className={`cad-tool-btn ${isActive ? "is-active" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.5rem",
                height: "2.5rem",
                border: "none",
                borderRadius: "0.5rem",
                cursor: "pointer",
                background: isActive ? "#2563eb" : "transparent",
                color: isActive ? "#fff" : "#a8b5c4",
              }}
            >
              <Icon className="h-4 w-4" style={{ width: 16, height: 16 }} />
            </button>
          );
        })}
      </div>

      <div
        className="cad-tool-rail-tools"
        style={{ flex: 1, borderBottom: "none", overflowY: "auto" }}
      >
        <DrawerToggle
          icon={Layers}
          label="Layers"
          open={layersOpen}
          onToggle={() => setLayersOpen((o) => !o)}
        />
        <DrawerToggle
          icon={Palette}
          label="Legend"
          open={legendOpen}
          onToggle={() => setLegendOpen((o) => !o)}
        />
        <DrawerToggle
          icon={History}
          label="History"
          open={historyOpen}
          onToggle={() => setHistoryOpen((o) => !o)}
        />
      </div>

      {/* Flyout panels */}
      {layersOpen && (
        <FlyoutPanel title="Layer Filters" onClose={() => setLayersOpen(false)}>
          <div className="space-y-3">
            {(
              [
                { key: "plan" as const, label: "Plan" },
                { key: "grids" as const, label: "Grids" },
                { key: "columns" as const, label: "Columns" },
              ] as const
            ).map(({ key, label }) => (
              <label
                key={key}
                className="flex cursor-pointer items-center justify-between text-sm text-steel-200"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={layers[key]}
                  onChange={(e) =>
                    onLayersChange({ ...layers, [key]: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-steel-600 text-accent focus:ring-accent"
                />
              </label>
            ))}
            <div className="border-t border-steel-700 pt-3">
              <p className="mb-2 text-xs font-medium text-steel-400">
                Member length (ft): {lengthFilter.minFeet} – {lengthFilter.maxFeet}
              </p>
              <input
                type="range"
                min={0}
                max={50}
                value={lengthFilter.minFeet}
                onChange={(e) =>
                  onLengthFilterChange({
                    ...lengthFilter,
                    minFeet: Number(e.target.value),
                  })
                }
                style={{ width: "100%", marginBottom: "8px", accentColor: "#2563eb" }}
              />
              <input
                type="range"
                min={0}
                max={50}
                value={lengthFilter.maxFeet}
                onChange={(e) =>
                  onLengthFilterChange({
                    ...lengthFilter,
                    maxFeet: Number(e.target.value),
                  })
                }
                style={{ width: "100%", accentColor: "#2563eb" }}
              />
            </div>
          </div>
        </FlyoutPanel>
      )}

      {legendOpen && (
        <FlyoutPanel title="Member Color Legend" onClose={() => setLegendOpen(false)}>
          <div className="space-y-2">
            {legend.map((item, i) => (
              <label
                key={item.category}
                className="flex cursor-pointer items-center gap-2 text-sm text-steel-200"
              >
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(e) => {
                    const next = [...legend];
                    next[i] = { ...item, enabled: e.target.checked };
                    onLegendChange(next);
                  }}
                  className="h-3.5 w-3.5 rounded border-steel-600 text-accent"
                />
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="flex-1">{item.category}</span>
                <input
                  type="color"
                  value={item.color}
                  onChange={(e) => {
                    const next = [...legend];
                    next[i] = { ...item, color: e.target.value };
                    onLegendChange(next);
                  }}
                  className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent"
                />
              </label>
            ))}
          </div>
        </FlyoutPanel>
      )}

      {historyOpen && (
        <FlyoutPanel title="Action History" onClose={() => setHistoryOpen(false)}>
          <button
            type="button"
            onClick={onClearFeedbacks}
            className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg border border-steel-600 bg-steel-800 px-3 py-2 text-xs font-medium text-steel-200 hover:bg-steel-700"
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear All Feedbacks
          </button>
          <ul className="max-h-48 space-y-2 overflow-y-auto scrollbar-thin">
            {feedbackLog.length === 0 ? (
              <li className="text-xs text-steel-500">No feedback entries</li>
            ) : (
              feedbackLog.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded border border-steel-700 bg-steel-800/50 px-2 py-1.5 text-xs text-steel-300"
                >
                  {entry.message}
                </li>
              ))
            )}
          </ul>
        </FlyoutPanel>
      )}

      {abbrevOpen && activeTool === "abbrev" && (
        <FlyoutPanel title="Abbreviations" onClose={() => setAbbrevOpen(false)}>
          <dl className="space-y-1.5">
            {ABBREVIATIONS.map((a) => (
              <div key={a.code} className="flex gap-2 text-xs">
                <dt className="font-mono font-semibold text-accent">{a.code}</dt>
                <dd className="text-steel-300">{a.meaning}</dd>
              </div>
            ))}
          </dl>
        </FlyoutPanel>
      )}
    </aside>
  );
}

function DrawerToggle({
  icon: Icon,
  label,
  open,
  onToggle,
}: {
  icon: typeof Layers;
  label: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      onClick={onToggle}
      className={`cad-tool-btn ${open ? "is-active" : ""}`}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "2.5rem",
        height: "2.5rem",
        border: "none",
        borderRadius: "0.5rem",
        cursor: "pointer",
        background: open ? "#475668" : "transparent",
        color: open ? "#fff" : "#a8b5c4",
      }}
    >
      <Icon style={{ width: 16, height: 16 }} />
    </button>
  );
}

function FlyoutPanel({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="cad-flyout">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #475668",
          padding: "0.5rem 0.75rem",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#d1d9e2",
          }}
        >
          {title}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="cad-tool-btn"
          style={{ width: "1.75rem", height: "1.75rem" }}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>
      <div style={{ padding: "0.75rem", color: "#d1d9e2", fontSize: "0.875rem" }}>
        {children}
      </div>
    </div>
  );
}
