import { TicketsPanel } from "@/components/admin/panels/TicketsPanel";
import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminTicketsPage() {
  return (
    <AdminShell title="Tickets">
      <TicketsPanel />
    </AdminShell>
  );
}
