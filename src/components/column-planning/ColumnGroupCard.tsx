import type { ColumnGroup } from "@/types/column-planning";
import { CrossSectionDrawing } from "./CrossSectionDrawing";

interface ColumnGroupCardProps {
  group: ColumnGroup;
  isActive: boolean;
  onSelect: () => void;
}

export function ColumnGroupCard({
  group,
  isActive,
  onSelect,
}: ColumnGroupCardProps) {
  return (
    <article
      className={`flex flex-col rounded-xl border bg-white shadow-sm transition-all ${
        isActive
          ? "border-accent ring-2 ring-accent/20"
          : "border-steel-200 hover:border-steel-300"
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="border-b border-steel-100 bg-steel-50/80 px-4 py-3 text-left"
      >
        <h3 className="text-sm font-bold text-steel-900">
          {group.label}
          {group.isSelected && (
            <span className="font-medium text-accent"> (Selected)</span>
          )}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-steel-500">
          {group.profileLabel}
        </p>
      </button>

      <div className="border-b border-steel-100 bg-steel-50/40 px-3 py-4">
        <CrossSectionDrawing group={group} highlighted={isActive} />
      </div>

      <dl className="flex flex-1 flex-col gap-3 p-4 text-sm">
        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Joint Connection
          </dt>
          <dd className="mt-0.5 font-medium text-steel-800">
            {group.jointMethodology}
          </dd>
        </div>

        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Vertical Elevations
          </dt>
          <dd className="mt-1 space-y-0.5">
            {group.elevationTicks.map((tick) => (
              <div
                key={tick}
                className="flex items-center gap-2 font-mono text-xs text-steel-700"
              >
                <span className="inline-block h-px w-3 bg-steel-400" aria-hidden />
                {tick}
              </div>
            ))}
          </dd>
        </div>

        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Base Plate
          </dt>
          <dd className="mt-0.5 text-steel-700">{group.basePlate}</dd>
        </div>

        <div>
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Anchors
          </dt>
          <dd className="mt-0.5 text-steel-700">{group.anchors}</dd>
        </div>

        <div className="mt-auto border-t border-steel-100 pt-3">
          <dt className="text-[10px] font-semibold uppercase tracking-wider text-steel-400">
            Columns
          </dt>
          <dd className="mt-1 font-mono text-xs leading-relaxed text-steel-800">
            {group.columnIds.join(", ")}
          </dd>
        </div>
      </dl>
    </article>
  );
}
