import { formatDateTime } from "@/lib/format";
import { MOCK_ACTIVITY_LOG } from "@/lib/admin/mock-data";
import type { ActivityStatus } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";

function StatusPill({ status }: { status: ActivityStatus }) {
  const styles: Record<ActivityStatus, string> = {
    Success: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Failed: "bg-red-100 text-red-800 border-red-200",
    Pending: "bg-amber-100 text-amber-800 border-amber-200",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function ActivityPanel() {
  return (
    <AdminPanel
      title="Activity Log"
      description="Enterprise processing stream and audit trail"
    >
      <div className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-steel-200 bg-steel-50">
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  #
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Operator
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Event
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Project
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Page
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Status
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Executed
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ACTIVITY_LOG.map((entry, i) => (
                <tr
                  key={entry.id}
                  className={`border-b border-steel-100 hover:bg-steel-50 ${
                    i % 2 === 0 ? "bg-white" : "bg-steel-50/50"
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-steel-500">
                    {entry.index}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <p className="font-medium text-steel-900">{entry.operator}</p>
                    <p className="text-xs text-steel-500">{entry.operatorEmail}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="rounded-md bg-steel-100 px-2 py-1 text-xs font-medium text-steel-700">
                      {entry.eventType}
                    </span>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-steel-700">
                    {entry.projectName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-500">
                    {entry.pageReference ?? "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusPill status={entry.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDateTime(entry.executedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminPanel>
  );
}
