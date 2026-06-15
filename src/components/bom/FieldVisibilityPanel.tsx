"use client";

import { Columns3, Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { ALL_BOM_COLUMNS } from "@/lib/bom/constants";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { BomColumnKey, BomCustomField } from "@/types/bom";
import { ColumnToggle } from "./ColumnToggle";

interface FieldVisibilityPanelProps {
  visibility: Record<BomColumnKey, boolean>;
  onVisibilityChange: (key: BomColumnKey, visible: boolean) => void;
  customFields: BomCustomField[];
  onAddCustomField: (name: string) => void;
  onToggleCustomField: (id: string, visible: boolean) => void;
}

export function FieldVisibilityPanel({
  visibility,
  onVisibilityChange,
  customFields,
  onAddCustomField,
  onToggleCustomField,
}: FieldVisibilityPanelProps) {
  const [open, setOpen] = useState(false);
  const [newFieldName, setNewFieldName] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useClickOutside(panelRef, () => setOpen(false), open);

  const handleAddField = () => {
    const trimmed = newFieldName.trim();
    if (!trimmed) return;
    onAddCustomField(trimmed);
    setNewFieldName("");
  };

  return (
    <div ref={panelRef} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={open ? "bom-btn bom-btn--active" : "bom-btn"}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <Columns3 className="h-4 w-4" />
        Field visibility
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Field visibility configuration"
          className="bom-dropdown bom-dropdown--left"
          style={{ top: "100%" }}
        >
          <div className="flex items-center justify-between border-b border-steel-200 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-steel-900">
                Column visibility
              </p>
              <p className="text-xs text-steel-500">
                Toggle tracked BOM fields on the matrix
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-steel-500 hover:bg-steel-100"
              aria-label="Close panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[min(60vh,420px)] space-y-1 overflow-y-auto p-3 scrollbar-thin">
            <p className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-steel-400">
              Core fields (18)
            </p>
            {ALL_BOM_COLUMNS.filter((c) => c.core).map((col) => (
              <ColumnToggle
                key={col.key}
                label={col.label}
                color={col.color}
                enabled={visibility[col.key]}
                onChange={(v) => onVisibilityChange(col.key, v)}
              />
            ))}

            <p className="px-1 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-steel-400">
              Extended tracking
            </p>
            {ALL_BOM_COLUMNS.filter((c) => !c.core).map((col) => (
              <ColumnToggle
                key={col.key}
                label={col.label}
                color={col.color}
                enabled={visibility[col.key]}
                onChange={(v) => onVisibilityChange(col.key, v)}
              />
            ))}

            {customFields.length > 0 && (
              <>
                <p className="px-1 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-steel-400">
                  Custom fields
                </p>
                {customFields.map((field) => (
                  <ColumnToggle
                    key={field.id}
                    label={field.name}
                    color="#475569"
                    enabled={field.visible}
                    onChange={(v) => onToggleCustomField(field.id, v)}
                  />
                ))}
              </>
            )}
          </div>

          <div className="border-t border-steel-200 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={newFieldName}
                onChange={(e) => setNewFieldName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddField()}
                placeholder="field name"
                className="min-w-0 flex-1 rounded-lg border border-steel-200 px-3 py-2 text-sm text-steel-900 placeholder:text-steel-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              <button
                type="button"
                onClick={handleAddField}
                title="+ Add New Field"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add New Field</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
