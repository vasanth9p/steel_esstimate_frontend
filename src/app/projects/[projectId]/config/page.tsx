import { ProjectConfigContent } from "@/components/project/ProjectConfigContent";
import { ProjectWorkspaceShell } from "@/components/project/ProjectWorkspaceShell";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectConfigPage({ params }: PageProps) {
  const { projectId } = await params;
  return (
    <ProjectWorkspaceShell projectId={projectId} variant="full">
      <ProjectConfigContent />
    </ProjectWorkspaceShell>
  );
}
