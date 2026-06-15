import { PlansWorkspaceView } from "@/components/project/PlansWorkspaceView";
import { ProjectWorkspaceShell } from "@/components/project/ProjectWorkspaceShell";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectPlansPage({ params }: PageProps) {
  const { projectId } = await params;
  return (
    <ProjectWorkspaceShell projectId={projectId} variant="plans">
      <PlansWorkspaceView />
    </ProjectWorkspaceShell>
  );
}
