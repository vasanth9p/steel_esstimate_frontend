"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ShapeMappingRow, StructuralCategory } from "@/types/shop-connection";

interface ShapeMappingAccordionProps {
  categories: StructuralCategory[];
  onMappingChange?: (
    categoryId: string,
    rowId: string,
    field: keyof ShapeMappingRow,
    value: string
  ) => void;
}

export function ShapeMappingAccordion({
  categories,
  onMappingChange,
}: ShapeMappingAccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    categories[0]?.id ?? null
  );

  const toggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section className="space-y-3">
      <div className="mb-1">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-steel-600">
          Structural Shape Mapping
        </h2>
        <p className="mt-0.5 text-xs text-steel-500">
          Map geometric cross sections to shop platform code naming profiles
        </p>
      </div>

      {categories.map((category) => {
        const isOpen = expandedId === category.id;

        return (
          <div
            key={category.id}
            className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => toggle(category.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-steel-50"
            >
              <div className="min-w-0">
                <span className="text-base font-semibold text-steel-900">
                  {category.label}
                </span>
                <span className="ml-2 text-sm font-normal text-steel-500">
                  ({category.shapeCount} shape types)
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-steel-400 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="border-t border-steel-200">
                  <div className="overflow-x-auto scrollbar-thin">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <thead>
                        <tr className="bg-steel-50">
                          <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-steel-600">
                            Cross Section
                          </th>
                          <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-steel-600">
                            Code Profile
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.mappings.map((row, index) => (
                          <tr
                            key={row.id}
                            className={`border-t border-steel-100 ${
                              index % 2 === 0 ? "bg-white" : "bg-steel-50/40"
                            }`}
                          >
                            <td className="px-5 py-3">
                              <input
                                type="text"
                                value={row.crossSection}
                                onChange={(e) =>
                                  onMappingChange?.(
                                    category.id,
                                    row.id,
                                    "crossSection",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-md border border-steel-200 bg-white px-2.5 py-1.5 font-mono text-sm text-steel-800 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20"
                              />
                            </td>
                            <td className="px-5 py-3">
                              <input
                                type="text"
                                value={row.codeProfile}
                                onChange={(e) =>
                                  onMappingChange?.(
                                    category.id,
                                    row.id,
                                    "codeProfile",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-md border border-steel-200 bg-white px-2.5 py-1.5 font-mono text-sm text-steel-800 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
