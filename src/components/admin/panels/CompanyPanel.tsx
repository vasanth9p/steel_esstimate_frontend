"use client";

import {
  FolderKanban,
  Key,
  Mail,
  Pencil,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { INDUSTRY_OPTIONS } from "@/lib/admin/constants";
import { MOCK_COMPANY } from "@/lib/admin/mock-data";
import type { EditCompanyForm, IndustryVertical } from "@/types/admin";
import { AdminPanel } from "../ui/AdminPanel";
import { MetricCard } from "../ui/MetricCard";
import { Modal } from "../ui/Modal";

export function CompanyPanel() {
  const company = MOCK_COMPANY;
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState<EditCompanyForm>({
    name: company.name,
    email: company.email,
    industry: company.industry,
    website: company.website,
    address: company.address,
  });

  return (
    <AdminPanel
      title="Company Summary"
      description="Executive overview and organization configuration"
      action={
        <button
          type="button"
          onClick={() => setEditOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
        >
          <Pencil className="h-4 w-4" />
          Edit Company
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Projects"
          value={company.metrics.projects}
          icon={FolderKanban}
          accent="blue"
        />
        <MetricCard
          label="Members"
          value={company.metrics.members}
          icon={Users}
          accent="emerald"
        />
        <MetricCard
          label="Active Licenses"
          value={company.metrics.activeLicenses}
          icon={Key}
          accent="violet"
        />
        <MetricCard
          label="Pending Invitations"
          value={company.metrics.pendingInvitations}
          icon={UserPlus}
          accent="amber"
        />
      </div>

      <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-steel-900">
          Organization Details
        </h3>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-steel-400">Name</dt>
            <dd className="mt-1 text-sm font-medium text-steel-900">
              {form.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-steel-400">Email</dt>
            <dd className="mt-1 flex items-center gap-1.5 text-sm text-steel-900">
              <Mail className="h-3.5 w-3.5 text-steel-400" />
              {form.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-steel-400">Industry</dt>
            <dd className="mt-1 text-sm text-steel-900">{form.industry}</dd>
          </div>
          <div>
            <dt className="text-xs text-steel-400">Website</dt>
            <dd className="mt-1 text-sm text-accent">{form.website}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-steel-400">Address</dt>
            <dd className="mt-1 text-sm text-steel-900">{form.address}</dd>
          </div>
        </dl>
      </div>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Company"
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="rounded-lg px-4 py-2 text-sm text-steel-600 hover:bg-steel-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Save changes
            </button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Industry
            </label>
            <select
              value={form.industry}
              onChange={(e) =>
                setForm({
                  ...form,
                  industry: e.target.value as IndustryVertical,
                })
              }
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              {INDUSTRY_OPTIONS.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Website
            </label>
            <input
              type="url"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Address
            </label>
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={3}
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>
      </Modal>
    </AdminPanel>
  );
}
