import { HomeShell } from "@/components/layout/HomeShell";
import { ProjectsDashboardView } from "@/components/projects/ProjectsDashboardView";

export default function HomePage() {
  return (
    <HomeShell>
      <ProjectsDashboardView />
    </HomeShell>
  );
}
