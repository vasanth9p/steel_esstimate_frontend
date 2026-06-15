import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="col-span-full flex items-center justify-center rounded-xl border border-dashed border-steel-300 bg-white py-16 text-sm text-steel-500">
        No projects match your search.
      </div>
    );
  }

  return (
    <>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </>
  );
}
