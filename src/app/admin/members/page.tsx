import { MembersPanel } from "@/components/admin/panels/MembersPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminMembersPage() {
  return (
    <AdminShell title="Members">
      <MembersPanel />
    </AdminShell>
  );
}
