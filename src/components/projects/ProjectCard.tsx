import { DEFAULT_PROJECT_TAB } from "@/lib/project/constants";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Project } from "@/types/project";
import { ProjectIllustration } from "./ProjectIllustration";
import { ProjectCardMenu } from "./ProjectCardMenu";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const displayTitle = project.cardTitle ?? project.title;

  return (
    <article className="project-card group">
      <div className="project-card__meta">
        <span>{formatDate(project.createdAt)}</span>
        <div onClick={(e) => e.preventDefault()}>
          <ProjectCardMenu project={project} dark />
        </div>
      </div>
      <Link href={`/projects/${project.id}/${DEFAULT_PROJECT_TAB}`} className="block flex-1">
        <div className="project-card__thumb">
          <ProjectIllustration />
          {project.status === "In Progress" && (
            <span className="project-card__status">In Progress</span>
          )}
        </div>
        <h3 className="project-card__title">{displayTitle}</h3>
      </Link>
    </article>
  );
}
