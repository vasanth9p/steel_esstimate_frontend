import { CadEngineView } from "@/components/cad-engine/CadEngineView";
import { CanvasShell } from "@/components/layout/CanvasShell";

export default function CanvasPage() {
  return (
    <CanvasShell>
      <CadEngineView />
    </CanvasShell>
  );
}
