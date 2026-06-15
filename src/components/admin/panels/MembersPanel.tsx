import { formatDate } from "@/lib/format";
import { MOCK_TEAM_MEMBERS } from "@/lib/admin/mock-data";
import type { UserRole } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";

function RolePill({ role }: { role: UserRole }) {
  const styles: Record<UserRole, string> = {
    Manager: "bg-violet-100 text-violet-800 border-violet-200",
    Member: "bg-steel-100 text-steel-700 border-steel-200",
    Admin: "bg-red-100 text-red-800 border-red-200",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[role]}`}
    >
      {role}
    </span>
  );
}

function LicenseStatus({ status }: { status: string }) {
  if (status === "Active") {
    return (
      <span className="text-sm font-medium text-emerald-600">✓ Active</span>
    );
  }
  return <span className="text-sm text-steel-400">{status}</span>;
}

export function MembersPanel() {
  return (
    <AdminPanel
      title="Membership Roster"
      description="Team operational states and license assignments"
    >
      <div className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-steel-200 bg-steel-50">
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  #
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  User Name
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Email
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Role
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  License Status
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TEAM_MEMBERS.map((member, i) => (
                <tr
                  key={member.id}
                  className={`border-b border-steel-100 hover:bg-steel-50 ${
                    i % 2 === 0 ? "bg-white" : "bg-steel-50/50"
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-steel-500">
                    {member.index}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-steel-900">
                    {member.userName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {member.email}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <RolePill role={member.role} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <LicenseStatus status={member.licenseStatus} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDate(member.joinedAt)}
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
