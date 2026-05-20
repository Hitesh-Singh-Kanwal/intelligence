"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { titleForPath } from "@/lib/routes";

function crumbsForPath(pathname) {
  const base = [{ label: "Home", href: "/dashboard" }];
  if (!pathname || pathname === "/dashboard") return base;

  if (pathname.startsWith("/leads/")) {
    return [
      ...base,
      { label: "Lead Management", href: "/leads" },
      { label: "Lead Detail", href: null },
    ];
  }

  const title = titleForPath(pathname);
  if (title === "Operational Console") return base;
  return [...base, { label: title, href: null }];
}

export function AppBreadcrumbs() {
  const pathname = usePathname();
  const crumbs = crumbsForPath(pathname);

  return (
    <Breadcrumb className="hidden md:block">
      <BreadcrumbList>
        {crumbs.map((c, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <span key={`${c.label}-${idx}`} className="flex items-center gap-1.5">
              <BreadcrumbItem>
                {isLast || !c.href ? (
                  <BreadcrumbPage className="text-theme font-medium">
                    {c.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={c.href} className="text-muted hover:text-theme">
                      {c.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast ? (
                <BreadcrumbSeparator className="text-muted" />
              ) : null}
            </span>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
