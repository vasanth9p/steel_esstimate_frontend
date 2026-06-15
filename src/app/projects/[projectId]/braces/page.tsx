import { ProjectBracesContent } from "@/components/project/ProjectBracesContent";
import { ProjectWorkspaceShell } from "@/components/project/ProjectWorkspaceShell";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectBracesPage({ params }: PageProps) {
  const { projectId } = await params;
  return (
    <ProjectWorkspaceShell projectId={projectId} variant="full">
      <ProjectBracesContent />
    </ProjectWorkspaceShell>
  );
}
