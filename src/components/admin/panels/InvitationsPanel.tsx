"use client";

import { Plus, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { INVITATION_ROLES } from "@/lib/admin/constants";
import type { InvitationDraft, InvitationRole } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";

const emptyRow = (): InvitationDraft => ({
  email: "",
  fullName: "",
  role: "Member",
});

export function InvitationsPanel() {
  const [rows, setRows] = useState<InvitationDraft[]>([emptyRow()]);

  const updateRow = (
    index: number,
    field: keyof InvitationDraft,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row, i) =>
        i === index ? { ...row, [field]: value } : row
      )
    );
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);

  const removeRow = (index: number) => {
    if (rows.length === 1) {
      setRows([emptyRow()]);
      return;
    }
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <AdminPanel
      title="Invitations Dispatch"
      description="Distribute active license assignments to new team members"
      action={
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-2 rounded-lg border border-steel-200 bg-white px-4 py-2 text-sm font-medium text-steel-700 hover:bg-steel-50"
        >
          <Plus className="h-4 w-4" />
          Add row
        </button>
      }
    >
      <div className="space-y-4 rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
        {rows.map((row, index) => (
          <div
            key={index}
            className="grid gap-4 rounded-lg border border-steel-100 bg-steel-50/50 p-4 sm:grid-cols-[1fr_1fr_auto_auto]"
          >
            <div>
              <label className="mb-1 block text-xs font-medium text-steel-600">
                User Email
              </label>
              <input
                type="email"
                value={row.email}
                onChange={(e) => updateRow(index, "email", e.target.value)}
                placeholder="colleague@company.com"
                className="w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-steel-600">
                Full Name
              </label>
              <input
                type="text"
                value={row.fullName}
                onChange={(e) => updateRow(index, "fullName", e.target.value)}
                placeholder="Jane Smith"
                className="w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-steel-600">
                Access Permission
              </label>
              <select
                value={row.role}
                onChange={(e) =>
                  updateRow(index, "role", e.target.value as InvitationRole)
                }
                className="w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {INVITATION_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => removeRow(index)}
                className="rounded-lg p-2 text-steel-400 hover:bg-red-50 hover:text-red-600"
                aria-label="Remove invitation row"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            <Send className="h-4 w-4" />
            Send invitations
          </button>
        </div>
      </div>
    </AdminPanel>
  );
}
