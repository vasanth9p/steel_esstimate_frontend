"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  children: React.ReactNode;
  renderHeader: (props: { onMenuToggle: () => void }) => React.ReactNode;
}

export function AppShell({ children, renderHeader }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-steel-50">
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />
      <div
        className={`min-w-0 transition-all duration-300 max-md:pl-0 ${
          sidebarCollapsed ? "md:pl-[72px]" : "md:pl-60"
        }`}
      >
        {renderHeader({ onMenuToggle: () => setMobileNavOpen(true) })}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
