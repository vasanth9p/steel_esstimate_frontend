"use client";

import { Grid3X3, Home, List, Menu, Search } from "lucide-react";
import Link from "next/link";
import type { ViewLayout } from "@/types/project";
import { ProfileDropdown } from "./ProfileDropdown";

interface HeaderProps {
  viewLayout: ViewLayout;
  onViewLayoutChange: (layout: ViewLayout) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMenuToggle: () => void;
}

export function Header({
  viewLayout,
  onViewLayoutChange,
  searchQuery,
  onSearchChange,
  onMenuToggle,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-steel-200 bg-white px-4 lg:gap-4 lg:px-6">
      <button
        type="button"
        onClick={onMenuToggle}
        className="rounded-lg p-2 text-steel-600 hover:bg-steel-50 md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <Link
        href="/"
        className="flex shrink-0 items-center gap-2 rounded-lg p-2 text-steel-600 transition-colors hover:bg-steel-50 hover:text-accent"
        aria-label="Home"
      >
        <Home className="h-5 w-5" />
      </Link>

      <div className="relative mx-auto w-full max-w-xl flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-lg border border-steel-200 bg-steel-50 py-2 pl-10 pr-4 text-sm text-steel-900 placeholder:text-steel-400 focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
          aria-label="Search projects"
        />
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div
          className="flex rounded-lg border border-steel-200 bg-steel-50 p-0.5"
          role="group"
          aria-label="View layout"
        >
          <button
            type="button"
            onClick={() => onViewLayoutChange("grid")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              viewLayout === "grid"
                ? "bg-white text-accent shadow-sm"
                : "text-steel-500 hover:text-steel-700"
            }`}
            aria-pressed={viewLayout === "grid"}
          >
            <Grid3X3 className="h-4 w-4" />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            type="button"
            onClick={() => onViewLayoutChange("list")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              viewLayout === "list"
                ? "bg-white text-accent shadow-sm"
                : "text-steel-500 hover:text-steel-700"
            }`}
            aria-pressed={viewLayout === "list"}
          >
            <List className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>

        <ProfileDropdown />
      </div>
    </header>
  );
}
