"use client";

import { Cable, Save } from "lucide-react";
import { useCallback, useState } from "react";
import { MOCK_SHOP_CONNECTION } from "@/lib/shop-connection/mock-data";
import type { ShapeMappingRow, ShopConnectionConfig } from "@/types/shop-connection";
import { RoutingSettingsBar } from "./RoutingSettingsBar";
import { ShapeMappingAccordion } from "./ShapeMappingAccordion";

export function ShopConnectionView() {
  const [config, setConfig] = useState<ShopConnectionConfig>(MOCK_SHOP_CONNECTION);
  const [saved, setSaved] = useState(false);

  const handleRoutingChange = useCallback(
    (updates: Partial<ShopConnectionConfig["routing"]>) => {
      setConfig((prev) => ({
        ...prev,
        routing: { ...prev.routing, ...updates },
      }));
      setSaved(false);
    },
    []
  );

  const handleMappingChange = useCallback(
    (
      categoryId: string,
      rowId: string,
      field: keyof ShapeMappingRow,
      value: string
    ) => {
      setConfig((prev) => ({
        ...prev,
        categories: prev.categories.map((cat) =>
          cat.id === categoryId
            ? {
                ...cat,
                mappings: cat.mappings.map((row) =>
                  row.id === rowId ? { ...row, [field]: value } : row
                ),
              }
            : cat
        ),
      }));
      setSaved(false);
    },
    []
  );

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
            <Cable className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-steel-900">
              Shop Platform Connection
            </h1>
            <p className="mt-1 text-sm text-steel-500">
              Configure structural element routing and shape mappings for{" "}
              <span className="font-medium text-steel-700">
                {config.platform}
              </span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <Save className="h-4 w-4" />
          {saved ? "Saved" : "Save configuration"}
        </button>
      </div>

      <RoutingSettingsBar
        settings={config.routing}
        onChange={handleRoutingChange}
      />

      <ShapeMappingAccordion
        categories={config.categories}
        onMappingChange={handleMappingChange}
      />
    </div>
  );
}
