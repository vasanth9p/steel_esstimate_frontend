"use client";

import { Search } from "lucide-react";
import type { BomColumnKey, BomCustomField, BomLineItem } from "@/types/bom";
import { ExportActionMenu } from "./ExportActionMenu";
import { FieldVisibilityPanel } from "./FieldVisibilityPanel";

interface BomToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  visibility: Record<BomColumnKey, boolean>;
  onVisibilityChange: (key: BomColumnKey, visible: boolean) => void;
  customFields: BomCustomField[];
  onAddCustomField: (name: string) => void;
  onToggleCustomField: (id: string, visible: boolean) => void;
  rows: BomLineItem[];
  visibleKeys: BomColumnKey[];
  filteredCount: number;
  totalCount: number;
}

export function BomToolbar({
  searchQuery,
  onSearchChange,
  visibility,
  onVisibilityChange,
  customFields,
  onAddCustomField,
  onToggleCustomField,
  rows,
  visibleKeys,
  filteredCount,
  totalCount,
}: BomToolbarProps) {
  return (
    <div className="bom-toolbar">
      <div className="bom-toolbar-row">
        <div className="bom-toolbar-actions">
          <FieldVisibilityPanel
            visibility={visibility}
            onVisibilityChange={onVisibilityChange}
            customFields={customFields}
            onAddCustomField={onAddCustomField}
            onToggleCustomField={onToggleCustomField}
          />
          <ExportActionMenu rows={rows} visibleKeys={visibleKeys} />
        </div>

        <div className="bom-search-wrap">
          <Search
            className="h-4 w-4"
            style={{
              position: "absolute",
              left: "0.75rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#7a8da3",
              pointerEvents: "none",
            }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter piecemark, section, grade…"
            className="bom-search"
          />
        </div>
      </div>

      <p className="bom-toolbar-meta">
        Showing <strong>{filteredCount.toLocaleString()}</strong> of{" "}
        {totalCount.toLocaleString()} BOM records
      </p>
    </div>
  );
}
