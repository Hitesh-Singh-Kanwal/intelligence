"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ClipboardList, ShieldAlert, Timer, Zap } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page/PageHeader";
import { StatusBadge } from "@/components/status/StatusBadge";
import { PriorityBadge } from "@/components/gov/PriorityBadge";
import { SeverityLabel } from "@/components/gov/SeverityLabel";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { LEADS, ACTIVITIES } from "@/constants/mock-data";
import { formatTs, clampText } from "@/lib/format";
import { KpiCard } from "@/features/dashboard/KpiCard";
import { statusPie, teamDistribution, themeAnalytics, trend6m } from "@/features/dashboard/charts";

const DashboardCharts = dynamic(
  () => import("@/features/dashboard/DashboardCharts").then((m) => m.DashboardCharts),
  { ssr: false }
);

export default function DashboardPage() {
  const totals = {
    total: 142,
    active: 48,
    flagged: 11,
    dormant: 7,
    closed: 22,
  };

  const flagged = LEADS.filter((l) => l.status === "Flagged").slice(0, 4);
  const pendingAction = LEADS.filter((l) => l.status === "Pending Review").slice(0, 4);
  const recentActivity = ACTIVITIES.slice(0, 5);

  return (
    <div className="contents">
      <PageHeader
        title="Operational Dashboard"
        meta="OPS-OVERVIEW"
        desk="Special Cell HQ — Command View"
        subtitle="Consolidated posture for lead intake, risk escalation, and desk activity. Data reflects registered cases in the last 90 days."
        right={
          <Button asChild className="btn-primary h-9">
            <Link href="/leads">
              Case registry <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          label="Total leads"
          value={totals.total}
          hint="Rolling 90-day registry window"
          icon={ClipboardList}
          trend={{ positive: true, label: "4.2% vs prior period" }}
        />
        <KpiCard
          label="Active leads"
          value={totals.active}
          hint="Assigned and under investigation"
          icon={Zap}
          trend={{ positive: true, label: "2 desks reporting progress" }}
        />
        <KpiCard
          label="Flagged leads"
          value={totals.flagged}
          hint="Requires command review within 24h"
          icon={ShieldAlert}
          trend={{ positive: false, label: "3 new since yesterday" }}
        />
        <KpiCard
          label="Dormant leads"
          value={totals.dormant}
          hint="No field update ≥ 14 days"
          icon={Timer}
        />
        <KpiCard
          label="Closed leads"
          value={totals.closed}
          hint="Disposed or handed to partner agency"
          icon={ClipboardList}
        />
      </div>

      <DashboardCharts
        trend6m={trend6m}
        statusPie={statusPie}
        teamDistribution={teamDistribution}
        themeAnalytics={themeAnalytics}
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3 min-w-0">
        <SectionPanel
          title="Flagged leads"
          refCode="FLG-01"
          description="Cases elevated for immediate supervisory review."
          count={flagged.length}
          noPadding
        >
          <Table className="table-gov">
            <TableHeader>
              <TableRow className="border-muted hover:bg-transparent">
                <TableHead>Case reference</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flagged.map((l) => (
                <TableRow key={l.id} className="border-muted hover-theme">
                  <TableCell className="py-2">
                    <Link
                      href={`/leads/${encodeURIComponent(l.id)}`}
                      className="block group"
                    >
                      <div className="text-sm text-theme font-medium group-hover:underline">
                        {clampText(l.title, 42)}
                      </div>
                      <div className="mt-0.5 font-mono text-sm text-muted">{l.id}</div>
                    </Link>
                  </TableCell>
                  <TableCell className="py-2">
                    <StatusBadge status={l.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </SectionPanel>

        <SectionPanel
          title="Pending action"
          refCode="PND-02"
          description="Awaiting assignment, review, or inter-agency input."
          count={pendingAction.length}
          noPadding
        >
          <Table className="table-gov">
            <TableHeader>
              <TableRow className="border-muted hover:bg-transparent">
                <TableHead>Case reference</TableHead>
                <TableHead>Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingAction.map((l) => (
                <TableRow key={l.id} className="border-muted hover-theme">
                  <TableCell className="py-2">
                    <Link href={`/leads/${encodeURIComponent(l.id)}`} className="block">
                      <div className="text-sm text-theme font-medium">{clampText(l.title, 42)}</div>
                      <div className="mt-0.5 text-sm text-muted">{l.category}</div>
                    </Link>
                  </TableCell>
                  <TableCell className="py-2">
                    <PriorityBadge priority={l.priority} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </SectionPanel>

        <SectionPanel
          title="Recent activity"
          refCode="ACT-03"
          description="Latest officer actions and system events."
          count={recentActivity.length}
        >
          <div className="p-2.5 space-y-2">
            {recentActivity.map((a) => (
              <div
                key={a.id}
                className="rounded-md border border-muted bg-theme p-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 text-sm font-medium text-theme">
                    {clampText(a.title, 56)}
                  </div>
                  <SeverityLabel severity={a.severity} />
                </div>
                <div className="mt-1.5 font-mono text-xs text-muted">
                  {a.id} • {formatTs(a.ts)}
                </div>
                <div className="mt-1 text-xs text-muted">{a.by}</div>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {clampText(a.details, 100)}
                </p>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </div>
  );
}
