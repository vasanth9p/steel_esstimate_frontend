"use client";

import {
  LABOR_CODE_CONNECTION_OPTIONS,
  MEMBER_LENGTH_BASIS_OPTIONS,
} from "@/lib/shop-connection/constants";
import type { RoutingSettings } from "@/types/shop-connection";

interface RoutingSettingsBarProps {
  settings: RoutingSettings;
  onChange: (updates: Partial<RoutingSettings>) => void;
}

export function RoutingSettingsBar({
  settings,
  onChange,
}: RoutingSettingsBarProps) {
  return (
    <section className="rounded-xl border border-steel-200 bg-white shadow-sm">
      <div className="border-b border-steel-100 bg-steel-50/80 px-5 py-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-steel-600">
          Routing Settings Terminal
        </h2>
        <p className="mt-0.5 text-xs text-steel-500">
          Labor code routing and member length basis for shop export
        </p>
      </div>

      <div className="space-y-6 p-5">
        {/* Apply Labor Code Routing toggle */}
        <div className="flex flex-col gap-3 rounded-lg border border-steel-200 bg-steel-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-steel-900">
              Apply Labor Code Routing
            </p>
            <p className="mt-0.5 text-xs text-steel-500">
              Route structural members through configured labor code connections
              on export
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.applyLaborCodeRouting}
            onClick={() =>
              onChange({
                applyLaborCodeRouting: !settings.applyLaborCodeRouting,
              })
            }
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30 ${
              settings.applyLaborCodeRouting ? "bg-accent" : "bg-steel-300"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                settings.applyLaborCodeRouting
                  ? "translate-x-6"
                  : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Labor Code Connections */}
        <div className="rounded-lg border border-steel-200 p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <label
              htmlFor="labor-code-connection"
              className="text-sm font-medium text-steel-900"
            >
              Labor Code Connections
            </label>
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
              Under Development
            </span>
          </div>
          <select
            id="labor-code-connection"
            value={settings.laborCodeConnection}
            onChange={(e) =>
              onChange({
                laborCodeConnection: e.target
                  .value as RoutingSettings["laborCodeConnection"],
              })
            }
            disabled={!settings.applyLaborCodeRouting}
            className="w-full max-w-md rounded-lg border border-steel-200 bg-white px-3 py-2.5 text-sm text-steel-800 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-steel-100 disabled:text-steel-400"
          >
            {LABOR_CODE_CONNECTION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Member length basis */}
        <div className="rounded-lg border border-steel-200 p-4">
          <label
            htmlFor="member-length-basis"
            className="mb-3 block text-sm font-medium text-steel-900"
          >
            Member length basis
          </label>
          <select
            id="member-length-basis"
            value={settings.memberLengthBasis}
            onChange={(e) =>
              onChange({
                memberLengthBasis: e.target
                  .value as RoutingSettings["memberLengthBasis"],
              })
            }
            className="w-full max-w-md rounded-lg border border-steel-200 bg-white px-3 py-2.5 text-sm text-steel-800 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {MEMBER_LENGTH_BASIS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
