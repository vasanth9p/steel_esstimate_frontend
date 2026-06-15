"use client";

import { useMemo, useRef } from "react";
import { ALL_BOM_COLUMNS, BOM_ROW_HEIGHT } from "@/lib/bom/constants";
import { useVirtualRows } from "@/hooks/useVirtualRows";
import type { BomColumnDefinition, BomColumnKey, BomLineItem } from "@/types/bom";
import { BomStatusPill } from "./BomStatusPill";

interface BomMatrixProps {
  rows: BomLineItem[];
  visibility: Record<BomColumnKey, boolean>;
  selectedRowId: string | null;
  onSelectRow: (id: string | null) => void;
}

function getCellValue(row: BomLineItem, key: BomColumnKey): string | number {
  const value = row[key];
  if (typeof value === "number") return value;
  return value ?? "—";
}

function CellContent({
  row,
  column,
}: {
  row: BomLineItem;
  column: BomColumnDefinition;
}) {
  if (column.key === "status") {
    return <BomStatusPill status={row.status} />;
  }
  if (column.key === "piecemark") {
    return (
      <span style={{ fontFamily: "monospace", fontSize: "0.75rem", fontWeight: 600 }}>
        {row.piecemark}
      </span>
    );
  }
  if (column.key === "weight") {
    return (
      <span style={{ fontVariantNumeric: "tabular-nums" }}>
        {row.weight.toLocaleString("en-US", { maximumFractionDigits: 1 })}
      </span>
    );
  }
  return (
    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
      {getCellValue(row, column.key)}
    </span>
  );
}

export function BomMatrix({
  rows,
  visibility,
  selectedRowId,
  onSelectRow,
}: BomMatrixProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerScrollRef = useRef<HTMLDivElement>(null);

  const visibleColumns = useMemo(
    () => ALL_BOM_COLUMNS.filter((col) => visibility[col.key]),
    [visibility]
  );

  const tableWidth = useMemo(
    () => visibleColumns.reduce((sum, col) => sum + col.width, 48),
    [visibleColumns]
  );

  const { startIndex, endIndex, offsetY, totalHeight, onScroll } =
    useVirtualRows({
      rowCount: rows.length,
      rowHeight: BOM_ROW_HEIGHT,
      containerRef: scrollRef,
    });

  const visibleRows = useMemo(
    () => rows.slice(startIndex, Math.max(startIndex, endIndex + 1)),
    [rows, startIndex, endIndex]
  );

  const syncHeaderScroll = () => {
    if (scrollRef.current && headerScrollRef.current) {
      headerScrollRef.current.scrollLeft = scrollRef.current.scrollLeft;
    }
  };

  const handleBodyScroll = () => {
    onScroll();
    syncHeaderScroll();
  };

  if (visibleColumns.length === 0) {
    return (
      <div className="bom-empty">
        Enable at least one column in Field visibility to render the BOM matrix.
      </div>
    );
  }

  const rowEndDisplay = rows.length === 0 ? 0 : endIndex + 1;

  return (
    <div className="bom-matrix">
      <div className="bom-matrix-meta">
        <span>
          <strong>{rows.length.toLocaleString()}</strong> line items ·{" "}
          <strong>{visibleColumns.length}</strong> active columns
        </span>
        <span>
          Virtualized scroll · rows {rows.length === 0 ? 0 : startIndex + 1}–
          {rowEndDisplay} rendered
        </span>
      </div>

      <div ref={headerScrollRef} className="bom-matrix-header-wrap">
        <div style={{ minWidth: tableWidth }}>
          <div className="bom-matrix-header-row" role="row">
            <div className="bom-matrix-col-index" role="columnheader">
              #
            </div>
            {visibleColumns.map((col) => (
              <div
                key={col.key}
                role="columnheader"
                style={{ width: col.width, minWidth: col.width }}
                className={`bom-matrix-col-head ${
                  col.align === "right" ? "bom-matrix-cell--right" : ""
                }`}
              >
                <span
                  className="bom-matrix-col-dot"
                  style={{ backgroundColor: col.color }}
                  aria-hidden
                />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  {col.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleBodyScroll}
        className="bom-matrix-body scrollbar-thin"
      >
        <div style={{ minWidth: tableWidth, height: totalHeight, position: "relative" }}>
          <div
            style={{
              transform: `translateY(${offsetY}px)`,
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
            }}
          >
            {visibleRows.map((row, i) => {
              const rowIndex = startIndex + i;
              const selected = selectedRowId === row.id;
              return (
                <div
                  key={row.id}
                  role="row"
                  onClick={() => onSelectRow(selected ? null : row.id)}
                  style={{ height: BOM_ROW_HEIGHT }}
                  className={`bom-matrix-row ${
                    selected
                      ? "bom-matrix-row--selected"
                      : rowIndex % 2 === 1
                        ? "bom-matrix-row--alt"
                        : ""
                  }`}
                >
                  <div className="bom-matrix-cell-index" role="gridcell">
                    {rowIndex + 1}
                  </div>
                  {visibleColumns.map((col) => (
                    <div
                      key={col.key}
                      role="gridcell"
                      style={{ width: col.width, minWidth: col.width }}
                      className={`bom-matrix-cell ${
                        col.align === "right" ? "bom-matrix-cell--right" : ""
                      }`}
                    >
                      <CellContent row={row} column={col} />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
