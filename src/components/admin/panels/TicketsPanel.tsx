"use client";

import { FolderOpen } from "lucide-react";
import { useMemo, useState } from "react";
import { TICKET_TYPE_FILTERS } from "@/lib/admin/constants";
import { MOCK_TICKETS } from "@/lib/admin/mock-data";
import type { TicketTypeFilter } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";

export function TicketsPanel() {
  const [typeFilter, setTypeFilter] = useState<TicketTypeFilter>("All Types");

  const filteredTickets = useMemo(() => {
    if (typeFilter === "All Types") return MOCK_TICKETS;
    return MOCK_TICKETS.filter((t) => t.type === typeFilter);
  }, [typeFilter]);

  return (
    <AdminPanel
      title="Ticket Tracking Hub"
      description="Track and manage system support requests"
      action={
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as TicketTypeFilter)}
          className="rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm text-steel-700 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          aria-label="Filter by issue type"
        >
          {TICKET_TYPE_FILTERS.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      }
    >
      {filteredTickets.length === 0 ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-steel-300 bg-white px-6 py-16 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-steel-100">
            <FolderOpen className="h-12 w-12 text-steel-400" strokeWidth={1.25} />
          </div>
          <p className="max-w-sm text-sm text-steel-500">
            You haven&apos;t submitted any tickets yet.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-steel-200 bg-steel-50">
                <th className="px-4 py-3 font-semibold text-steel-700">Title</th>
                <th className="px-4 py-3 font-semibold text-steel-700">Type</th>
                <th className="px-4 py-3 font-semibold text-steel-700">Status</th>
                <th className="px-4 py-3 font-semibold text-steel-700">Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="border-b border-steel-100 hover:bg-steel-50"
                >
                  <td className="px-4 py-3 font-medium text-steel-900">
                    {ticket.title}
                  </td>
                  <td className="px-4 py-3 text-steel-600">{ticket.type}</td>
                  <td className="px-4 py-3 text-steel-600">{ticket.status}</td>
                  <td className="px-4 py-3 text-steel-600">{ticket.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminPanel>
  );
}
