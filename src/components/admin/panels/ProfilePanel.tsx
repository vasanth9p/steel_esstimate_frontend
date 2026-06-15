"use client";

import { Building2, KeyRound, Mail, User } from "lucide-react";
import { useState } from "react";
import { MOCK_USER_PROFILE } from "@/lib/admin/mock-data";
import { AdminPanel } from "../ui/AdminPanel";
import { Modal } from "../ui/Modal";

export function ProfilePanel() {
  const profile = MOCK_USER_PROFILE;
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  return (
    <AdminPanel
      title="Personal Profile"
      description="Your account overview and security settings"
    >
      <div className="mx-auto max-w-2xl">
        <div className="overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-steel-800 to-steel-600 px-6 py-8">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-xl font-bold text-white ring-4 ring-white/30">
                {profile.avatarInitials}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {profile.fullName}
                </h2>
                <span className="mt-1 inline-flex rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium text-white">
                  {profile.role}
                </span>
              </div>
            </div>
          </div>

          <dl className="divide-y divide-steel-100">
            <div className="flex items-start gap-4 px-6 py-5">
              <User className="mt-0.5 h-5 w-5 shrink-0 text-steel-400" />
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-steel-400">
                  Full Name
                </dt>
                <dd className="mt-1 text-sm font-medium text-steel-900">
                  {profile.fullName}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4 px-6 py-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-steel-400" />
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-steel-400">
                  Contact Email
                </dt>
                <dd className="mt-1 text-sm font-medium text-steel-900">
                  {profile.email}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4 px-6 py-5">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-steel-400" />
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-steel-400">
                  Enterprise Organization
                </dt>
                <dd className="mt-1 text-sm font-medium text-steel-900">
                  {profile.organization}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4 px-6 py-5">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-accent-light text-[10px] font-bold text-accent">
                R
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-steel-400">
                  Role
                </dt>
                <dd className="mt-2">
                  <span className="inline-flex rounded-full border border-accent/30 bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
                    {profile.role}
                  </span>
                </dd>
              </div>
            </div>
          </dl>

          <div className="border-t border-steel-100 bg-steel-50 px-6 py-4">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-steel-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-steel-900"
            >
              <KeyRound className="h-4 w-4" />
              Change password
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="Change password"
        footer={
          <>
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="rounded-lg px-4 py-2 text-sm text-steel-600 hover:bg-steel-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Update password
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Current password
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              New password
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-steel-600">
              Confirm new password
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-steel-200 px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>
      </Modal>
    </AdminPanel>
  );
}
