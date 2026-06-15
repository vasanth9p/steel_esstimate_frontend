"use client";

import {
  DESIGN_STANDARDS,
  PAPER_SIZES,
  PROJECT_STATUSES,
  SCALES,
} from "@/lib/constants";
import type { BlankProjectForm } from "@/types/project";

interface BlankProjectTabProps {
  form: BlankProjectForm;
  onChange: (updates: Partial<BlankProjectForm>) => void;
}

export function BlankProjectTab({ form, onChange }: BlankProjectTabProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Paper Size
        </label>
        <select
          value={form.paperSize}
          onChange={(e) =>
            onChange({
              paperSize: e.target.value as BlankProjectForm["paperSize"],
            })
          }
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          {PAPER_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Scale
        </label>
        <select
          value={form.scale}
          onChange={(e) =>
            onChange({ scale: e.target.value as BlankProjectForm["scale"] })
          }
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          {SCALES.map((scale) => (
            <option key={scale} value={scale}>
              {scale}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Pages
        </label>
        <input
          type="number"
          min={1}
          max={50}
          value={form.pages}
          onChange={(e) => {
            const val = Math.min(50, Math.max(1, Number(e.target.value) || 1));
            onChange({ pages: val });
          }}
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
        <p className="mt-0.5 text-[10px] text-steel-400">Max 50 pages</p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Name
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Project name"
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Project Number
        </label>
        <input
          type="text"
          value={form.projectNumber}
          onChange={(e) => onChange({ projectNumber: e.target.value })}
          placeholder="e.g. SG-2024-007"
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Status
        </label>
        <select
          value={form.status}
          onChange={(e) =>
            onChange({
              status: e.target.value as BlankProjectForm["status"],
            })
          }
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          {PROJECT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Design Standard
        </label>
        <select
          value={form.designStandard}
          onChange={(e) =>
            onChange({
              designStandard: e.target
                .value as BlankProjectForm["designStandard"],
            })
          }
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          {DESIGN_STANDARDS.map((std) => (
            <option key={std} value={std}>
              {std}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium text-steel-600">
          Unit System
        </label>
        <div className="flex rounded-lg border border-steel-200 p-0.5">
          {(["Imperial", "Metric"] as const).map((unit) => (
            <button
              key={unit}
              type="button"
              onClick={() => onChange({ unitSystem: unit })}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                form.unitSystem === unit
                  ? "bg-accent text-white"
                  : "text-steel-600 hover:bg-steel-50"
              }`}
            >
              {unit}
            </button>
          ))}
        </div>
      </div>

      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-medium text-steel-600">
          Location
        </label>
        <input
          type="text"
          value={form.location}
          onChange={(e) => onChange({ location: e.target.value })}
          placeholder="City, State / Province"
          className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-steel-200 bg-steel-50 p-4 transition-colors hover:bg-steel-100/50">
          <input
            type="checkbox"
            checked={form.analyticsOptIn}
            onChange={(e) => onChange({ analyticsOptIn: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-steel-300 text-accent focus:ring-accent"
          />
          <div>
            <span className="text-sm font-medium text-steel-800">
              Analytics optimization
            </span>
            <p className="mt-0.5 text-xs text-steel-500">
              Opt in to AI-powered analytics optimization for structural
              estimating workflows.
            </p>
          </div>
        </label>
      </div>
    </div>
  );
}
