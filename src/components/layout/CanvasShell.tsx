"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { ProfileDropdown } from "./ProfileDropdown";

interface CanvasShellProps {
  children: React.ReactNode;
}

const rootStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  minHeight: "100dvh",
  overflow: "hidden",
  backgroundColor: "#1a2028",
  color: "#e8ecf0",
};

const workspaceStyle: React.CSSProperties = {
  display: "flex",
  flex: "1 1 auto",
  flexDirection: "row",
  minHeight: 0,
  width: "100%",
  overflow: "hidden",
};

export function CanvasShell({ children }: CanvasShellProps) {
  useEffect(() => {
    document.body.classList.add("canvas-route");
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";
    return () => {
      document.body.classList.remove("canvas-route");
      document.documentElement.style.height = "";
      document.body.style.height = "";
    };
  }, []);

  return (
    <div className="cad-root" style={rootStyle}>
      <header
        className="cad-header"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          height: "3.5rem",
          flexShrink: 0,
          padding: "0 1rem",
          borderBottom: "1px solid #323c48",
          backgroundColor: "#2c343f",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.375rem 0.75rem",
            borderRadius: "0.5rem",
            fontSize: "0.875rem",
            color: "#d1d9e2",
            textDecoration: "none",
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          Projects
        </Link>
        <div style={{ flex: 1, textAlign: "center", minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#7a8da3",
            }}
          >
            Logic Core
          </p>
          <p
            style={{
              margin: "0.125rem 0 0",
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#fff",
            }}
          >
            Blueprint Execution Canvas
          </p>
        </div>
        <ProfileDropdown />
      </header>
      <div className="cad-workspace" style={workspaceStyle}>
        {children}
      </div>
    </div>
  );
}
