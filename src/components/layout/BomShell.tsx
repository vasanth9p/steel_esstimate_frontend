"use client";

import { AppShell } from "./AppShell";
import { BomHeader } from "./BomHeader";

interface BomShellProps {
  children: React.ReactNode;
}

export function BomShell({ children }: BomShellProps) {
  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <BomHeader onMenuToggle={onMenuToggle} />
      )}
    >
      {children}
    </AppShell>
  );
}
