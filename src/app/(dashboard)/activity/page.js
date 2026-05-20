"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Filter } from "lucide-react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { SeverityLabel } from "@/components/gov/SeverityLabel";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Timeline } from "@/components/timeline/Timeline";
import { StatusBadge } from "@/components/status/StatusBadge";
import { ACTIVITIES, LEADS } from "@/constants/mock-data";
import { formatTs, clampText } from "@/lib/format";

const SEVERITIES = ["all", "Info", "Warning", "Critical"];

export default function ActivityMonitorPage() {
  const [severity, setSeverity] = useState("all");

  const feed = useMemo(() => {
    if (severity === "all") return ACTIVITIES;
    return ACTIVITIES.filter((a) => a.severity === severity);
  }, [severity]);

  const flagged = useMemo(() => LEADS.filter((l) => l.status === "Flagged"), []);
  const dormant = useMemo(() => LEADS.filter((l) => l.status === "Dormant"), []);

  return (
    <div className="contents">
      <PageHeader
        title="Activity Monitor"
        meta="LIVE-FEED"
        subtitle="Operational feed, escalations, and dormant case indicators across active desks."
        right={
          <div className="flex items-center gap-2">
            <Select value={severity} onValueChange={setSeverity}>
              <SelectTrigger className="w-[200px] bg-surface border-muted text-theme focus:ring-theme">
                <Filter className="mr-2 h-4 w-4 text-muted" />
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent className="bg-surface border-muted text-theme">
                {SEVERITIES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s === "all" ? "All severities" : s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
              Mark reviewed
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SectionPanel
          title="Activity feed"
          refCode="FEED-01"
          description="Chronological log of officer actions and system-generated events."
          count={feed.length}
          className="xl:col-span-2"
        >
          <div className="p-4">
            <Timeline
              items={feed}
              render={(a) => (
                <div className="rounded-lg border border-muted bg-surface p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-theme truncate">
                        {a.title}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {a.by} • {formatTs(a.ts)} •{" "}
                        <Link href={`/leads/${encodeURIComponent(a.leadId)}`} className="underline underline-offset-4 text-theme">
                          {a.leadId}
                        </Link>
                      </div>
                    </div>
                    <SeverityLabel severity={a.severity} />
                  </div>
                  <div className="mt-2 text-xs text-muted">{clampText(a.details, 220)}</div>
                </div>
              )}
            />
          </div>
        </SectionPanel>

        <div className="space-y-4">
          <SectionPanel
            title="Flagged leads"
            refCode="FLG-02"
            description="Cases requiring immediate attention."
            count={flagged.length}
          >
            <div className="p-3 space-y-2">
              {flagged.slice(0, 4).map((l) => (
                <Link
                  key={l.id}
                  href={`/leads/${encodeURIComponent(l.id)}`}
                  className="block rounded-lg border border-muted bg-surface p-3 hover-theme"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-theme truncate">
                        {clampText(l.title, 52)}
                      </div>
                      <div className="mt-1 text-xs text-muted">{l.category}</div>
                    </div>
                    <StatusBadge status={l.status} />
                  </div>
                </Link>
              ))}
            </div>
          </SectionPanel>

          <SectionPanel
            title="Dormant cases"
            refCode="DRM-03"
            description="No substantive update in 14+ days."
            count={dormant.length}
          >
            <div className="p-3 space-y-2">
              {dormant.slice(0, 4).map((l) => (
                <Link
                  key={l.id}
                  href={`/leads/${encodeURIComponent(l.id)}`}
                  className="block rounded-lg border border-muted bg-surface p-3 hover-theme"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-theme truncate">
                        {clampText(l.title, 52)}
                      </div>
                      <div className="mt-1 text-xs text-muted">{l.location}</div>
                    </div>
                    <div className="flex items-center gap-2 text-warning">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="text-xs text-muted">Dormant</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </SectionPanel>
        </div>
      </div>
    </div>
  );
}

