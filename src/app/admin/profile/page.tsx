import { ProfilePanel } from "@/components/admin/panels/ProfilePanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminProfilePage() {
  return (
    <AdminShell title="Profile">
      <ProfilePanel />
    </AdminShell>
  );
}
