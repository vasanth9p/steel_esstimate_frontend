"use client";

import "@/app/bom/bom.css";
import { Table2 } from "lucide-react";
import { useMemo, useState } from "react";
import { DEFAULT_COLUMN_VISIBILITY } from "@/lib/bom/constants";
import { generateMockBomRows } from "@/lib/bom/mock-data";
import type { BomColumnKey, BomCustomField } from "@/types/bom";
import { BomMatrix } from "./BomMatrix";
import { BomToolbar } from "./BomToolbar";

const BOM_ROW_COUNT = 480;

interface BomViewProps {
  embedded?: boolean;
}

export function BomView({ embedded = false }: BomViewProps) {
  const [allRows] = useState(() => generateMockBomRows(BOM_ROW_COUNT));
  const [searchQuery, setSearchQuery] = useState("");
  const [visibility, setVisibility] = useState(DEFAULT_COLUMN_VISIBILITY);
  const [customFields, setCustomFields] = useState<BomCustomField[]>([]);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  const visibleKeys = useMemo(
    () =>
      (Object.keys(visibility) as BomColumnKey[]).filter((key) => visibility[key]),
    [visibility]
  );

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allRows;
    return allRows.filter((row) =>
      [
        row.piecemark,
        row.section,
        row.category,
        row.main,
        row.grade,
        row.laborCode,
        row.pageSheet,
      ].some((field) => field.toLowerCase().includes(q))
    );
  }, [searchQuery, allRows]);

  const totalWeight = useMemo(
    () => filteredRows.reduce((sum, row) => sum + row.weight * row.qty, 0),
    [filteredRows]
  );

  return (
    <div className={embedded ? "bom-workspace bom-workspace--embedded" : "bom-workspace"}>
      <div className="bom-header-row">
        <div className="bom-title-block">
          <div className="bom-icon">
            <Table2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="bom-title">Bill of Materials Workspace</h1>
            <p className="bom-subtitle">
              High-density tracking matrix for Logic Core structural fabrication
              data
            </p>
          </div>
        </div>
        <dl className="bom-stats">
          <div>
            <dt>Total weight</dt>
            <dd>
              {totalWeight.toLocaleString("en-US", { maximumFractionDigits: 0 })}{" "}
              lb
            </dd>
          </div>
          <div>
            <dt>Active columns</dt>
            <dd>{visibleKeys.length}</dd>
          </div>
        </dl>
      </div>

      <BomToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        visibility={visibility}
        onVisibilityChange={(key, visible) =>
          setVisibility((prev) => ({ ...prev, [key]: visible }))
        }
        customFields={customFields}
        onAddCustomField={(name) =>
          setCustomFields((prev) => [
            ...prev,
            {
              id: `custom-${Date.now()}`,
              name,
              visible: true,
            },
          ])
        }
        onToggleCustomField={(id, visible) =>
          setCustomFields((prev) =>
            prev.map((f) => (f.id === id ? { ...f, visible } : f))
          )
        }
        rows={filteredRows}
        visibleKeys={visibleKeys}
        filteredCount={filteredRows.length}
        totalCount={allRows.length}
      />

      <BomMatrix
        rows={filteredRows}
        visibility={visibility}
        selectedRowId={selectedRowId}
        onSelectRow={setSelectedRowId}
      />
    </div>
  );
}
