"use client";

import { AppShell } from "./AppShell";
import { AdminHeader } from "./AdminHeader";

interface AdminShellProps {
  title: string;
  children: React.ReactNode;
}

export function AdminShell({ title, children }: AdminShellProps) {
  return (
    <AppShell
      renderHeader={({ onMenuToggle }) => (
        <AdminHeader title={title} onMenuToggle={onMenuToggle} />
      )}
    >
      {children}
    </AppShell>
  );
}
