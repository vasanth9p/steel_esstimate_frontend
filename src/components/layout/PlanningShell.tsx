"use client";

import { AppShell } from "./AppShell";
import { PlanningHeader } from "./PlanningHeader";

interface PlanningShellProps {
  children: React.ReactNode;
}

export function PlanningShell({ children }: PlanningShellProps) {
  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <PlanningHeader onMenuToggle={onMenuToggle} />
      )}
    >
      {children}
    </AppShell>
  );
}
