"use client";

import { ChevronDown, Download, FileSpreadsheet } from "lucide-react";
import { useRef, useState } from "react";
import { exportBillOfMaterial, exportTeklaEpmExcel } from "@/lib/bom/export";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { BomColumnKey, BomLineItem } from "@/types/bom";

interface ExportActionMenuProps {
  rows: BomLineItem[];
  visibleKeys: BomColumnKey[];
}

export function ExportActionMenu({ rows, visibleKeys }: ExportActionMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useClickOutside(menuRef, () => setOpen(false), open);

  return (
    <div ref={menuRef} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={open ? "bom-btn bom-btn--active" : "bom-btn"}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Download className="h-4 w-4" />
        Export
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="bom-dropdown bom-dropdown--right"
          style={{ top: "100%" }}
        >
          <p className="border-b border-steel-100 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Export pipeline
          </p>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              exportTeklaEpmExcel(rows);
              setOpen(false);
            }}
            className="bom-dropdown-item"
          >
            <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <div>
              <p className="text-sm font-medium text-steel-900">
                Tekla EPM Excel
              </p>
              <p className="text-xs text-steel-500">
                Tekla PowerFab / EPM-compatible column stream
              </p>
            </div>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              exportBillOfMaterial(rows, visibleKeys);
              setOpen(false);
            }}
            className="bom-dropdown-item"
            style={{ borderTop: "1px solid #e8ecf0" }}
          >
            <Download className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="text-sm font-medium text-steel-900">
                Export Bill of Material
              </p>
              <p className="text-xs text-steel-500">
                Comprehensive flat-file dump of visible columns
              </p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
