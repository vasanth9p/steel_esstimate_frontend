"use client";

interface ProjectEmptyPanelProps {
  title: string;
  description: string;
}

export function ProjectEmptyPanel({ title, description }: ProjectEmptyPanelProps) {
  return (
    <div className="project-tab-empty">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
