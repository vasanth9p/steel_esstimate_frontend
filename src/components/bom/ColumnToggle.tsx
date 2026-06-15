"use client";

interface ColumnToggleProps {
  label: string;
  color: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

export function ColumnToggle({
  label,
  color,
  enabled,
  onChange,
}: ColumnToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-steel-200 bg-white px-3 py-2.5 transition-colors hover:border-steel-300">
      <span className="flex min-w-0 items-center gap-2">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden
        />
        <span className="truncate text-sm font-medium text-steel-800">
          {label}
        </span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={`${label} column visibility`}
        onClick={() => onChange(!enabled)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          enabled ? "" : "bg-steel-200"
        }`}
        style={enabled ? { backgroundColor: color } : undefined}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}
