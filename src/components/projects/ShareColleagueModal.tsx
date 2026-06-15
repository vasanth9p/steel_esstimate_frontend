"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { MOCK_COLLEAGUES } from "@/lib/mock-data";
import type { Colleague } from "@/types/project";

interface ShareColleagueModalProps {
  projectTitle: string;
  onClose: () => void;
  onShare?: (colleague: Colleague) => void;
}

export function ShareColleagueModal({
  projectTitle,
  onClose,
  onShare,
}: ShareColleagueModalProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_COLLEAGUES;
    return MOCK_COLLEAGUES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div
      className="absolute left-0 top-full z-50 mt-1 w-72 rounded-lg border border-steel-200 bg-white shadow-xl"
      role="dialog"
      aria-label="Share with colleague"
    >
      <div className="flex items-center justify-between border-b border-steel-100 px-3 py-2">
        <p className="text-xs font-semibold text-steel-700">Share project</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1 text-steel-400 hover:bg-steel-100 hover:text-steel-600"
          aria-label="Close share panel"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="truncate px-3 py-1.5 text-[11px] text-steel-500">{projectTitle}</p>
      <div className="relative px-3 pb-2">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-steel-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Lookup colleague..."
          className="w-full rounded-md border border-steel-200 py-1.5 pl-8 pr-2 text-xs focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/20"
          autoFocus
        />
      </div>
      <ul className="max-h-40 overflow-y-auto border-t border-steel-100 scrollbar-thin">
        {filtered.length === 0 ? (
          <li className="px-3 py-4 text-center text-xs text-steel-400">
            No colleagues found
          </li>
        ) : (
          filtered.map((colleague) => (
            <li key={colleague.id}>
              <button
                type="button"
                onClick={() => setSelected(colleague.id)}
                className={`flex w-full flex-col gap-0.5 px-3 py-2 text-left transition-colors hover:bg-steel-50 ${
                  selected === colleague.id ? "bg-accent-light" : ""
                }`}
              >
                <span className="text-xs font-medium text-steel-800">
                  {colleague.name}
                </span>
                <span className="text-[10px] text-steel-500">{colleague.email}</span>
                <span className="text-[10px] text-steel-400">{colleague.role}</span>
              </button>
            </li>
          ))
        )}
      </ul>
      <div className="flex justify-end gap-2 border-t border-steel-100 px-3 py-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-2.5 py-1 text-xs text-steel-600 hover:bg-steel-100"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!selected}
          onClick={() => {
            const colleague = MOCK_COLLEAGUES.find((c) => c.id === selected);
            if (colleague) onShare?.(colleague);
            onClose();
          }}
          className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Share
        </button>
      </div>
    </div>
  );
}
