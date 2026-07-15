import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

export const dashboardNav: DashboardNavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/dashboard/skills", label: "Skills", icon: Wrench },
  { href: "/dashboard/certifications", label: "Certifications", icon: Sparkles },
  { href: "/dashboard/resume", label: "Resume", icon: FileText },
  { href: "/dashboard/messages", label: "Messages", icon: Inbox },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/seo", label: "SEO", icon: Search },
];
