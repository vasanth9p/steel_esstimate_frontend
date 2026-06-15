"use client";

import { useEffect } from "react";
import { GenieTopBar } from "./GenieTopBar";

interface HomeShellProps {
  children: React.ReactNode;
}

export function HomeShell({ children }: HomeShellProps) {
  useEffect(() => {
    document.body.classList.add("genie-app");
    return () => document.body.classList.remove("genie-app");
  }, []);

  return (
    <div className="genie-shell">
      <GenieTopBar />
      <main className="genie-main">{children}</main>
    </div>
  );
}
