/** Administration domain schemas for Steel Genie */

export type UserRole = "Manager" | "Member" | "Admin";

export type TicketType =
  | "Bug"
  | "Feature Request"
  | "Support"
  | "Billing"
  | "Other";

export type TicketTypeFilter = TicketType | "All Types";

export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export type LicenseClass = "Trial" | "Standard" | "Enterprise";

export type LicenseStatus = "Active" | "Expired" | "Pending";

export type InvitationRole = "Member" | "Manager";

export type ActivityEventType =
  | "Export BOM"
  | "Export Project"
  | "Parse Page"
  | "Scan Project"
  | "Delete Project";

export type ActivityStatus = "Success" | "Failed" | "Pending";

export type IndustryVertical =
  | "Steel Fabrication"
  | "Structural Engineering"
  | "Construction"
  | "Manufacturing"
  | "General Engineering"
  | "Other";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  role: UserRole;
  avatarInitials: string;
}

export interface SupportTicket {
  id: string;
  title: string;
  type: TicketType;
  status: TicketStatus;
  createdAt: string;
  description: string;
}

export interface CompanyMetrics {
  projects: number;
  members: number;
  activeLicenses: number;
  pendingInvitations: number;
}

export interface CompanyProfile {
  id: string;
  name: string;
  email: string;
  industry: IndustryVertical;
  website: string;
  address: string;
  metrics: CompanyMetrics;
}

export interface TeamMember {
  id: string;
  index: number;
  userName: string;
  email: string;
  role: UserRole;
  licenseStatus: "Active" | "Inactive" | "Pending";
  joinedAt: string;
}

export interface InvitationDraft {
  email: string;
  fullName: string;
  role: InvitationRole;
}

export interface LicenseAllocation {
  id: string;
  index: number;
  licenseClass: LicenseClass;
  accountName: string;
  validFrom: string;
  validUntil: string;
  status: LicenseStatus;
}

export interface ActivityLogEntry {
  id: string;
  index: number;
  operator: string;
  operatorEmail: string;
  eventType: ActivityEventType;
  projectName: string;
  pageReference: string | null;
  status: ActivityStatus;
  executedAt: string;
}

export interface EditCompanyForm {
  name: string;
  email: string;
  industry: IndustryVertical;
  website: string;
  address: string;
}

export interface NewLicenseRequest {
  licenseClass: LicenseClass;
  accountName: string;
  notes: string;
}

export type AdminRouteId =
  | "profile"
  | "tickets"
  | "company"
  | "members"
  | "invitations"
  | "licenses"
  | "activity";

export interface AdminNavItem {
  id: AdminRouteId;
  label: string;
  href: string;
  icon: string;
  description: string;
}
