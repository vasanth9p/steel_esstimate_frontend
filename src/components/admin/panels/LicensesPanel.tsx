"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { formatDate } from "@/lib/format";
import { LICENSE_CLASSES } from "@/lib/admin/constants";
import { MOCK_LICENSES } from "@/lib/admin/mock-data";
import type { LicenseClass, LicenseStatus, NewLicenseRequest } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";
import { Modal } from "../ui/Modal";

function StatusPill({ status }: { status: LicenseStatus }) {
  const styles: Record<LicenseStatus, string> = {
    Active: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Expired: "bg-steel-100 text-steel-600 border-steel-200",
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

export function LicensesPanel() {
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestForm, setRequestForm] = useState<NewLicenseRequest>({
    licenseClass: "Standard",
    accountName: "",
    notes: "",
  });

  return (
    <AdminPanel
      title="Licenses Configuration"
      description="Enterprise license allocations and period tracking"
      action={
        <button
          type="button"
          onClick={() => setRequestOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
        >
          <Plus className="h-4 w-4" />
          Request New License
        </button>
      }
    >
      <div className="overflow-hidden rounded-xl border border-steel-200 bg-white shadow-sm">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-steel-200 bg-steel-50">
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  #
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  License Class
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Account Name
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Valid From
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Valid Until
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-steel-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_LICENSES.map((license, i) => (
                <tr
                  key={license.id}
                  className={`border-b border-steel-100 hover:bg-steel-50 ${
                    i % 2 === 0 ? "bg-white" : "bg-steel-50/50"
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-steel-500">
                    {license.index}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="font-medium text-steel-900">
                      {license.licenseClass}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-700">
                    {license.accountName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDate(license.validFrom)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-steel-600">
                    {formatDate(license.validUntil)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusPill status={license.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="Request New License"
        footer={
          <>
            <button
              type="button"
              onClick={() => setRequestOpen(false)}
              className="rounded-lg px-4 py-2 text-sm text-steel-600 hover:bg-steel-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setRequestOpen(false)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Submit request
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              License Class
            </label>
            <select
              value={requestForm.licenseClass}
              onChange={(e) =>
                setRequestForm({
                  ...requestForm,
                  licenseClass: e.target.value as LicenseClass,
                })
              }
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              {LICENSE_CLASSES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Target Account Name
            </label>
            <input
              type="text"
              value={requestForm.accountName}
              onChange={(e) =>
                setRequestForm({ ...requestForm, accountName: e.target.value })
              }
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Notes
            </label>
            <textarea
              value={requestForm.notes}
              onChange={(e) =>
                setRequestForm({ ...requestForm, notes: e.target.value })
              }
              rows={3}
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>
      </Modal>
    </AdminPanel>
  );
}
