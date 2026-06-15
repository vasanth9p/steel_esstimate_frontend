import { BomView } from "@/components/bom/BomView";
import { ProjectWorkspaceShell } from "@/components/project/ProjectWorkspaceShell";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectBomPage({ params }: PageProps) {
  const { projectId } = await params;
  return (
    <ProjectWorkspaceShell projectId={projectId} variant="full">
      <BomView embedded />
    </ProjectWorkspaceShell>
  );
}
