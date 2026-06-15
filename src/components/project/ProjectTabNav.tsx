"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROJECT_TABS } from "@/lib/project/constants";

interface ProjectTabNavProps {
  projectId: string;
}

export function ProjectTabNav({ projectId }: ProjectTabNavProps) {
  const pathname = usePathname();

  return (
    <nav className="project-tabs" aria-label="Project workspace">
      {PROJECT_TABS.map((tab) => {
        const href = `/projects/${projectId}/${tab.id}`;
        const isActive = pathname.includes(`/${tab.id}`);
        return (
          <Link
            key={tab.id}
            href={href}
            className={`project-tab ${isActive ? "is-active" : ""}`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
