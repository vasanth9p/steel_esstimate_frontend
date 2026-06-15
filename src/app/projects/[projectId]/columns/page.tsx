import { ProjectColumnsContent } from "@/components/project/ProjectColumnsContent";
import { ProjectWorkspaceShell } from "@/components/project/ProjectWorkspaceShell";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectColumnsPage({ params }: PageProps) {
  const { projectId } = await params;
  return (
    <ProjectWorkspaceShell projectId={projectId} variant="full">
      <ProjectColumnsContent />
    </ProjectWorkspaceShell>
  );
}
