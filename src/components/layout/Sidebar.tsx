"use client";

import {
  Activity,
  BarChart3,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Cog,
  DraftingCompass,
  Table2,
  Key,
  LayoutGrid,
  Mail,
  Settings2,
  Ticket,
  User,
  Users,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ADMIN_NAV_ITEMS } from "@/lib/admin/constants";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";

const workspaceIconMap = {
  LayoutGrid,
  BarChart3,
  BookOpen,
  DraftingCompass,
  Columns3,
  Cog,
  Table2,
} as const;

const adminIconMap = {
  User,
  Ticket,
  Building2,
  Users,
  Mail,
  Key,
  Activity,
} as const;

const workspaceNavItems = [
  { label: "Projects", href: "/", icon: "LayoutGrid" as const },
  { label: "Blueprint", href: "/canvas", icon: "DraftingCompass" as const },
  { label: "Columns", href: "/columns", icon: "Columns3" as const },
  { label: "BOM", href: "/bom", icon: "Table2" as const },
  { label: "Configure", href: "/configure", icon: "Cog" as const },
  { label: "Analytics", href: "/analytics", icon: "BarChart3" as const },
  { label: "Library", href: "/library", icon: "BookOpen" as const },
];

interface SidebarProps {
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({
  collapsed,
  onCollapsedChange,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const [adminExpanded, setAdminExpanded] = useState(isAdminRoute);

  const linkClass = (active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "bg-accent-light text-accent"
        : "text-steel-600 hover:bg-steel-50 hover:text-steel-900"
    } ${collapsed ? "justify-center" : ""}`;

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-steel-950/40 md:hidden"
          onClick={onMobileClose}
          aria-label="Close navigation"
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-steel-200 bg-white shadow-sm transition-all duration-300 md:translate-x-0 ${
          collapsed ? "w-[72px]" : "w-60"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-steel-200 px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
            <Wrench className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-steel-900">
                {BRAND_NAME}
              </p>
              <p className="truncate text-[10px] uppercase tracking-wider text-steel-400">
                {BRAND_TAGLINE}
              </p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin">
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-steel-400">
              Workspace
            </p>
          )}
          {workspaceNavItems.map((item) => {
            const Icon = workspaceIconMap[item.icon];
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onMobileClose}
                title={collapsed ? item.label : undefined}
                className={linkClass(isActive)}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}

          <div className="pt-3">
            {!collapsed ? (
              <button
                type="button"
                onClick={() => setAdminExpanded((e) => !e)}
                className="mb-1 flex w-full items-center justify-between px-3 text-[10px] font-semibold uppercase tracking-wider text-steel-400 hover:text-steel-600"
              >
                <span className="flex items-center gap-1.5">
                  <Settings2 className="h-3 w-3" />
                  Administration
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${adminExpanded ? "rotate-180" : ""}`}
                />
              </button>
            ) : (
              <Link
                href="/admin/profile"
                onClick={onMobileClose}
                title="Administration"
                className={`${linkClass(isAdminRoute)} py-2.5`}
              >
                <Settings2 className="h-4 w-4 shrink-0" />
              </Link>
            )}

            {adminExpanded &&
              !collapsed &&
              ADMIN_NAV_ITEMS.map((item) => {
                const Icon =
                  adminIconMap[item.icon as keyof typeof adminIconMap];
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onMobileClose}
                    className={`${linkClass(isActive)} pl-6`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => onCollapsedChange(!collapsed)}
          className="hidden items-center justify-center gap-2 border-t border-steel-200 py-3 text-steel-500 transition-colors hover:bg-steel-50 hover:text-steel-700 md:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </aside>
    </>
  );
}
