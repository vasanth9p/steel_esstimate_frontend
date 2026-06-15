import { formatDate, formatWeight } from "@/lib/format";
import type { Project } from "@/types/project";
import { StatusBadge } from "../ui/StatusBadge";

interface ProjectListProps {
  projects: Project[];
  dark?: boolean;
}

export function ProjectList({ projects, dark }: ProjectListProps) {
  if (dark) {
    return (
      <div
        style={{
          overflow: "hidden",
          borderRadius: "0.75rem",
          border: "1px solid var(--genie-border-subtle)",
          background: "var(--genie-surface)",
        }}
      >
        <div className="overflow-x-auto scrollbar-thin">
          <table style={{ width: "100%", minWidth: 960, fontSize: "0.875rem", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--genie-border)", color: "var(--genie-text-muted)" }}>
                {["Number", "Status", "Location", "Bid Due", "Main", "Total", "Weight", "Created"].map((h) => (
                  <th key={h} style={{ padding: "0.75rem 1rem", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} style={{ borderBottom: "1px solid var(--genie-border-subtle)" }}>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--genie-text)" }}>
                    {project.cardTitle ?? project.title}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>{project.status}</td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--genie-text-muted)" }}>{project.location}</td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--genie-text-muted)" }}>
                    {project.bidDue ? formatDate(project.bidDue) : "—"}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>{project.mainItems}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>{project.totalItems}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>{formatWeight(project.weightTons)}</td>
                  <td style={{ padding: "0.75rem 1rem", color: "var(--genie-text-muted)" }}>
                    {formatDate(project.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-b border-steel-200 bg-steel-50">
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Number
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Status
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Location
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Bid Due
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700 text-right">
                Main Items
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700 text-right">
                Total Items
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700 text-right">
                Weight (Tons)
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Created
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                Updated
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-12 text-center text-steel-500"
                >
                  No projects match your search.
                </td>
              </tr>
            ) : (
              projects.map((project, index) => (
                <tr
                  key={project.id}
                  className={`border-b border-steel-100 transition-colors hover:bg-steel-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-steel-50/50"
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3">
                    <div>
                      <p className="font-mono text-xs text-steel-500">
                        {project.number}
                      </p>
                      <p className="max-w-[200px] truncate font-medium text-steel-900">
                        {project.title}
                      </p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge status={project.status} size="sm" />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {project.location}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {project.bidDue ? formatDate(project.bidDue) : "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-steel-700">
                    {project.mainItems.toLocaleString()}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-steel-700">
                    {project.totalItems.toLocaleString()}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-steel-700">
                    {formatWeight(project.weightTons)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDate(project.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDate(project.updatedAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
