"use client";

import { Box, HelpCircle, Home, Upload } from "lucide-react";
import Link from "next/link";
import { GenieLogo } from "./GenieLogo";
import { ProfileDropdown } from "./ProfileDropdown";

interface GenieTopBarProps {
  projectName?: string;
  projectId?: string;
  center?: React.ReactNode;
}

export function GenieTopBar({ projectName, projectId, center }: GenieTopBarProps) {
  return (
    <header className="genie-topbar">
      <GenieLogo />
      {projectName && projectId ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginLeft: "0.5rem",
            color: "var(--genie-text-muted)",
            fontSize: "0.875rem",
          }}
        >
          <Link href="/" className="genie-icon-btn" aria-label="Home">
            <Home className="h-4 w-4" />
          </Link>
          <span style={{ color: "var(--genie-text-dim)" }}>|</span>
          <span style={{ fontWeight: 600, color: "var(--genie-text)" }}>
            {projectName}
          </span>
        </div>
      ) : (
        <Link
          href="/"
          className="genie-icon-btn"
          style={{ marginLeft: "0.25rem" }}
          aria-label="Home"
        >
          <Home className="h-4 w-4" />
        </Link>
      )}

      <div className="genie-topbar__center">{center}</div>

      <div className="genie-topbar__actions">
        {projectId && (
          <>
            <button type="button" className="genie-icon-btn" aria-label="3D view">
              <Box className="h-4 w-4" />
            </button>
            <button type="button" className="genie-icon-btn" aria-label="Upload">
              <Upload className="h-4 w-4" />
            </button>
          </>
        )}
        <button
          type="button"
          className="genie-icon-btn genie-icon-btn--badge"
          aria-label="Notifications"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="genie-badge">7</span>
        </button>
        <button type="button" className="genie-icon-btn" aria-label="Help">
          <HelpCircle className="h-4 w-4" />
        </button>
        <ProfileDropdown variant="genie" />
      </div>
    </header>
  );
}
