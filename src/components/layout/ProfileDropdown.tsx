"use client";

import { Building2, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { useClickOutside } from "@/hooks/useClickOutside";
import { MOCK_USER_PROFILE } from "@/lib/admin/mock-data";

interface ProfileDropdownProps {
  variant?: "default" | "genie";
}

export function ProfileDropdown({ variant = "default" }: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const profile = MOCK_USER_PROFILE;

  useClickOutside(ref, () => setOpen(false), open);

  const menuItems = [
    { label: "Profile", icon: User, href: "/admin/profile" },
    { label: "My Company", icon: Building2, href: "/admin/company" },
    { label: "Sign out", icon: LogOut, href: "#signout", danger: true },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={
          variant === "genie"
            ? "genie-avatar"
            : "flex h-9 w-9 items-center justify-center rounded-full bg-steel-700 text-white ring-2 ring-transparent transition-all hover:ring-accent/30 focus:outline-none focus:ring-2 focus:ring-accent"
        }
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="User profile menu"
      >
        {variant === "genie" ? (
          profile.avatarInitials
        ) : (
          <User className="h-4 w-4" />
        )}
      </button>

      {open && (
        <div
          className={`absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-lg border py-1 shadow-lg ${
            variant === "genie"
              ? "genie-profile-menu"
              : "border-steel-200 bg-white"
          }`}
          role="menu"
        >
          <div
            className={
              variant === "genie"
                ? "genie-profile-menu__header"
                : "border-b border-steel-100 px-4 py-3"
            }
          >
            <p className="text-sm font-semibold text-steel-900">{profile.fullName}</p>
            <p className="text-xs text-steel-500">{profile.email}</p>
            <p className="mt-0.5 text-xs text-steel-400">{profile.role}</p>
          </div>
          {menuItems.map((item) => {
            const className = `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-steel-50 ${
              item.danger
                ? "text-red-600 hover:bg-red-50"
                : "text-steel-700"
            }`;
            if (item.href.startsWith("/")) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={className}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={className}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
