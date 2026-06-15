"use client";

import { AppShell } from "./AppShell";
import { LibraryHeader } from "./LibraryHeader";

interface LibraryShellProps {
  children: React.ReactNode;
}

export function LibraryShell({ children }: LibraryShellProps) {
  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <LibraryHeader onMenuToggle={onMenuToggle} />
      )}
    >
      {children}
    </AppShell>
  );
}
