import { CompanyPanel } from "@/components/admin/panels/CompanyPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminCompanyPage() {
  return (
    <AdminShell title="Company">
      <CompanyPanel />
    </AdminShell>
  );
}
