"use client";

import { Columns3 } from "lucide-react";
import { useState } from "react";
import { MOCK_COLUMN_GROUPS } from "@/lib/column-planning/mock-data";
import { ColumnGroupCard } from "./ColumnGroupCard";

interface ColumnPlanningViewProps {
  embedded?: boolean;
}

export function ColumnPlanningView({ embedded = false }: ColumnPlanningViewProps) {
  const [activeGroupId, setActiveGroupId] = useState(
    MOCK_COLUMN_GROUPS.find((g) => g.isSelected)?.id ?? MOCK_COLUMN_GROUPS[0].id
  );

  return (
    <div className={embedded ? "genie-embedded-view" : "mx-auto max-w-7xl space-y-6"}>
      {!embedded && (
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
            <Columns3 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-steel-900">
              Column Assembly Planning
            </h1>
            <p className="mt-1 text-sm text-steel-500">
              Cross-section comparison matrix for Logic Core structural column
              clusters
            </p>
          </div>
        </div>
      )}

      <div
        className={
          embedded
            ? "flex gap-1 overflow-x-auto rounded-lg border p-1 scrollbar-thin"
            : "flex gap-1 overflow-x-auto rounded-lg border border-steel-200 bg-steel-100 p-1 scrollbar-thin"
        }
        style={
          embedded
            ? { borderColor: "var(--genie-border)", background: "var(--genie-accent-light)" }
            : undefined
        }
        role="tablist"
        aria-label="Column group selection"
      >
        {MOCK_COLUMN_GROUPS.map((group) => {
          const isActive = activeGroupId === group.id;
          const label =
            group.label +
            (group.isSelected ? " (Selected)" : "");

          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveGroupId(group.id)}
              className={`shrink-0 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? embedded
                    ? "shadow-sm"
                    : "bg-white text-accent shadow-sm"
                  : embedded
                    ? ""
                    : "text-steel-600 hover:bg-steel-50 hover:text-steel-900"
              }`}
              style={
                embedded
                  ? isActive
                    ? { background: "var(--genie-accent)", color: "#fff" }
                    : { color: "var(--genie-text-muted)" }
                  : undefined
              }
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Comparison matrix — all groups visible; active group emphasized */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {MOCK_COLUMN_GROUPS.map((group) => (
          <ColumnGroupCard
            key={group.id}
            group={group}
            isActive={activeGroupId === group.id}
            onSelect={() => setActiveGroupId(group.id)}
          />
        ))}
      </div>
    </div>
  );
}
