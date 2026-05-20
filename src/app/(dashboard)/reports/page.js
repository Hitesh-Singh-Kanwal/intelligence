"use client";

import { useMemo, useState } from "react";
import { Download, FileSpreadsheet, FileText, Filter } from "lucide-react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { REPORTS, EXPORT_HISTORY } from "@/features/reports/mock";
import { formatTs } from "@/lib/format";

function ExportCard({ title, subtitle, icon: Icon }) {
  return (
    <Card className="bg-card border-muted shadow-gov">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-lg bg-surface border border-muted grid place-items-center">
            <Icon className="h-4 w-4 text-theme" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-theme">{title}</div>
            <div className="mt-1 text-xs text-muted">{subtitle}</div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button className="btn-primary">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
            Queue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ReportsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return REPORTS.filter((r) => {
      if (status !== "all" && r.status !== status) return false;
      if (!qq) return true;
      return `${r.id} ${r.title} ${r.type} ${r.requestedBy}`.toLowerCase().includes(qq);
    });
  }, [q, status]);

  return (
    <div className="contents">
      <PageHeader
        title="Reports"
        meta="INTEL-OUTPUT"
        subtitle="Generate operational summaries and export deliverables for command review and inter-agency coordination."
        right={
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-muted text-theme">
              <SheetHeader>
                <SheetTitle>Report filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label className="text-muted">Search</Label>
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="ID, title, type, requester"
                    className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted">Status</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-surface border-muted text-theme">
                      <SelectItem value="all">All statuses</SelectItem>
                      <SelectItem value="Ready">Ready</SelectItem>
                      <SelectItem value="Generating">Generating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full btn-primary">
                  Apply filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ExportCard
          title="Export as PDF"
          subtitle="Standard operational format with embedded charts."
          icon={FileText}
        />
        <ExportCard
          title="Export as Excel"
          subtitle="Tabular export for analysis and distribution."
          icon={FileSpreadsheet}
        />
        <ExportCard
          title="Recent exports"
          subtitle="History of queued and completed exports."
          icon={Download}
        />
      </div>

      <Card className="bg-card border-muted shadow-gov">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-theme">Reports</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-muted">
                  <TableHead className="text-muted">Report</TableHead>
                  <TableHead className="text-muted">Type</TableHead>
                  <TableHead className="text-muted">Period</TableHead>
                  <TableHead className="text-muted">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.id} className="border-muted hover-theme">
                    <TableCell className="py-2">
                      <div className="text-sm font-medium text-theme">{r.title}</div>
                      <div className="text-xs text-muted">{r.id} • {r.requestedBy}</div>
                    </TableCell>
                    <TableCell className="py-2 text-sm text-muted">{r.type}</TableCell>
                    <TableCell className="py-2 text-sm text-muted">{r.period}</TableCell>
                    <TableCell className="py-2 text-sm text-muted">{r.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-muted shadow-gov">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-theme">Export history</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-muted">
                  <TableHead className="text-muted">Timestamp</TableHead>
                  <TableHead className="text-muted">Report</TableHead>
                  <TableHead className="text-muted">Format</TableHead>
                  <TableHead className="text-muted">Officer</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {EXPORT_HISTORY.map((e) => (
                  <TableRow key={e.id} className="border-muted hover-theme">
                    <TableCell className="py-2 text-sm text-muted">{formatTs(e.ts)}</TableCell>
                    <TableCell className="py-2 text-sm text-muted">{e.reportId}</TableCell>
                    <TableCell className="py-2 text-sm text-muted">{e.format}</TableCell>
                    <TableCell className="py-2 text-sm text-muted">{e.by}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

