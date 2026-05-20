import {
  Activity,
  BarChart3,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export const APP_NAME = "Integrated Intelligence & Lead Management System";
export const APP_ORG = "Delhi Police — Special Cell";

export const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "leads", label: "Lead Management", href: "/leads", icon: ClipboardList },
  { key: "activity", label: "Activity Monitor", href: "/activity", icon: Activity },
  { key: "reports", label: "Reports", href: "/reports", icon: BarChart3 },
  { key: "users", label: "User Management", href: "/users", icon: Users },
  { key: "audit", label: "Audit Logs", href: "/audit", icon: ShieldCheck },
  { key: "settings", label: "Settings", href: "/settings", icon: Settings },
];

export const QUICK_ACTIONS = [
  { key: "new-report", label: "Generate Report", icon: FileText },
];

