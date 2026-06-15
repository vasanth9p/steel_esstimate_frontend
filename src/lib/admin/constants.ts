import type {
  AdminNavItem,
  IndustryVertical,
  TicketTypeFilter,
} from "@/types/admin";

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    id: "profile",
    label: "Profile",
    href: "/admin/profile",
    icon: "User",
    description: "Personal profile overview",
  },
  {
    id: "tickets",
    label: "Tickets",
    href: "/admin/tickets",
    icon: "Ticket",
    description: "Issue tracking hub",
  },
  {
    id: "company",
    label: "Company",
    href: "/admin/company",
    icon: "Building2",
    description: "Company structural summary",
  },
  {
    id: "members",
    label: "Members",
    href: "/admin/members",
    icon: "Users",
    description: "Membership administration roster",
  },
  {
    id: "invitations",
    label: "Invitations",
    href: "/admin/invitations",
    icon: "Mail",
    description: "Invitations dispatch terminal",
  },
  {
    id: "licenses",
    label: "Licenses",
    href: "/admin/licenses",
    icon: "Key",
    description: "Licenses configuration",
  },
  {
    id: "activity",
    label: "Activity Log",
    href: "/admin/activity",
    icon: "Activity",
    description: "Enterprise audit stream",
  },
];

export const TICKET_TYPE_FILTERS: TicketTypeFilter[] = [
  "All Types",
  "Bug",
  "Feature Request",
  "Support",
  "Billing",
  "Other",
];

export const INDUSTRY_OPTIONS: IndustryVertical[] = [
  "Steel Fabrication",
  "Structural Engineering",
  "Construction",
  "Manufacturing",
  "General Engineering",
  "Other",
];

export const INVITATION_ROLES = ["Member", "Manager"] as const;

export const LICENSE_CLASSES = ["Trial", "Standard", "Enterprise"] as const;
