import { InvitationsPanel } from "@/components/admin/panels/InvitationsPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminInvitationsPage() {
  return (
    <AdminShell title="Invitations">
      <InvitationsPanel />
    </AdminShell>
  );
}
