"use client";

import { Home, Menu } from "lucide-react";
import Link from "next/link";
import { ProfileDropdown } from "./ProfileDropdown";

interface PlanningHeaderProps {
  onMenuToggle: () => void;
}

export function PlanningHeader({ onMenuToggle }: PlanningHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-steel-200 bg-white px-4 md:gap-4 md:px-6">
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
        className="flex shrink-0 items-center rounded-lg p-2 text-steel-600 transition-colors hover:bg-steel-50 hover:text-accent"
        aria-label="Home"
      >
        <Home className="h-5 w-5" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium uppercase tracking-wider text-steel-400">
          Engineering Planning
        </p>
        <h1 className="truncate text-sm font-semibold text-steel-900">
          Column cross-section layout
        </h1>
      </div>
      <ProfileDropdown />
    </header>
  );
}
