"use client";

import { useMemo, useState } from "react";
import { DEFAULT_LEGEND } from "@/lib/cad-engine/constants";
import {
  MOCK_FEEDBACK,
  MOCK_MEMBERS,
  MOCK_SHEETS,
  computeTakeoffMetrics,
} from "@/lib/cad-engine/mock-data";
import type {
  CanvasTool,
  FeedbackLogEntry,
  LayerVisibility,
  LegendColorMap,
  LengthFilter,
} from "@/types/cad-engine";
import { BlueprintViewport } from "./BlueprintViewport";
import { CalculationsRail } from "./CalculationsRail";
import { CanvasToolRail } from "./CanvasToolRail";

interface CadEngineViewProps {
  /** Inside project workspace — hide right calculations rail (properties panel used instead) */
  embedded?: boolean;
}

export function CadEngineView({ embedded = false }: CadEngineViewProps) {
  const [activeTool, setActiveTool] = useState<CanvasTool>("select");
  const [activeSheetId, setActiveSheetId] = useState(MOCK_SHEETS[0].id);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [layers, setLayers] = useState<LayerVisibility>({
    plan: true,
    grids: true,
    columns: true,
  });
  const [lengthFilter, setLengthFilter] = useState<LengthFilter>({
    minFeet: 0,
    maxFeet: 50,
  });
  const [legend, setLegend] = useState<LegendColorMap[]>(
    DEFAULT_LEGEND.map((l) => ({ ...l, enabled: true }))
  );
  const [feedbackLog, setFeedbackLog] =
    useState<FeedbackLogEntry[]>(MOCK_FEEDBACK);

  const activeSheet = MOCK_SHEETS.find((s) => s.id === activeSheetId)!;
  const sheetMembers = useMemo(
    () => MOCK_MEMBERS.filter((m) => m.sheetId === activeSheetId),
    [activeSheetId]
  );

  const projectMetrics = useMemo(
    () => computeTakeoffMetrics(MOCK_MEMBERS),
    []
  );
  const sheetMetrics = useMemo(
    () => computeTakeoffMetrics(MOCK_MEMBERS, activeSheetId),
    [activeSheetId]
  );

  return (
    <>
      <CanvasToolRail
        activeTool={activeTool}
        onToolChange={setActiveTool}
        layers={layers}
        onLayersChange={setLayers}
        lengthFilter={lengthFilter}
        onLengthFilterChange={setLengthFilter}
        legend={legend}
        onLegendChange={setLegend}
        feedbackLog={feedbackLog}
        onClearFeedbacks={() => setFeedbackLog([])}
      />

      <div
        className="cad-center"
        style={{
          display: "flex",
          flex: "1 1 auto",
          flexDirection: "column",
          minWidth: 0,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <div
          className="cad-sheet-tabs"
          style={{
            display: "flex",
            gap: "0.5rem",
            flexShrink: 0,
            padding: "0.375rem 0.75rem",
            borderBottom: "1px solid #475668",
            backgroundColor: "#2c343f",
          }}
        >
          {MOCK_SHEETS.map((sheet) => (
            <button
              key={sheet.id}
              type="button"
              onClick={() => {
                setActiveSheetId(sheet.id);
                setSelectedMemberId(null);
              }}
              className={`cad-sheet-tab ${
                activeSheetId === sheet.id ? "is-active" : ""
              }`}
              style={{
                border: "none",
                borderRadius: "0.25rem",
                padding: "0.25rem 0.75rem",
                fontSize: "0.75rem",
                fontWeight: 500,
                cursor: "pointer",
                background:
                  activeSheetId === sheet.id ? "#2563eb" : "transparent",
                color: activeSheetId === sheet.id ? "#fff" : "#a8b5c4",
              }}
            >
              {sheet.sheetNumber}
            </button>
          ))}
        </div>
        <BlueprintViewport
          activeTool={activeTool}
          members={sheetMembers}
          layers={layers}
          lengthFilter={lengthFilter}
          selectedMemberId={selectedMemberId}
          onSelectMember={setSelectedMemberId}
          sheetLabel={activeSheet.name}
          sheetNumber={activeSheet.sheetNumber}
        />
      </div>

      {!embedded && (
        <CalculationsRail
          projectMetrics={projectMetrics}
          sheetMetrics={sheetMetrics}
          sheetLabel={`${activeSheet.sheetNumber} ${activeSheet.name}`}
        />
      )}
    </>
  );
}
