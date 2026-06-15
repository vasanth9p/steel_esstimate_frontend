import { ConfigPipelineView } from "@/components/config-pipeline/ConfigPipelineView";
import { ConfigShell } from "@/components/layout/ConfigShell";

export default function ConfigurePage() {
  return (
    <ConfigShell>
      <ConfigPipelineView />
    </ConfigShell>
  );
}
