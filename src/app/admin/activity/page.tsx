import { ActivityPanel } from "@/components/admin/panels/ActivityPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminActivityPage() {
  return (
    <AdminShell title="Activity Log">
      <ActivityPanel />
    </AdminShell>
  );
}
