import { LicensesPanel } from "@/components/admin/panels/LicensesPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminLicensesPage() {
  return (
    <AdminShell title="Licenses">
      <LicensesPanel />
    </AdminShell>
  );
}
