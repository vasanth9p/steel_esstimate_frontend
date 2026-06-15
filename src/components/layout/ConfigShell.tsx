"use client";

import { AppShell } from "./AppShell";
import { ConfigHeader } from "./ConfigHeader";

interface ConfigShellProps {
  children: React.ReactNode;
}

export function ConfigShell({ children }: ConfigShellProps) {
  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <ConfigHeader onMenuToggle={onMenuToggle} />
      )}
    >
      {children}
    </AppShell>
  );
}
