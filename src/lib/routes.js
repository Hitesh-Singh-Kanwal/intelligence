export const ROUTE_TITLES = {
  "/dashboard": "Dashboard",
  "/leads": "Lead Management",
  "/activity": "Activity Monitor",
  "/reports": "Reports",
  "/users": "User Management",
  "/audit": "Audit Logs",
  "/settings": "Settings",
};

export function titleForPath(pathname) {
  if (!pathname) return "Operational Console";
  if (pathname.startsWith("/leads/")) return "Lead Detail";
  return ROUTE_TITLES[pathname] ?? "Operational Console";
}

