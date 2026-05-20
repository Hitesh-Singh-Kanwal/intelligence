"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { SeverityLabel } from "@/components/gov/SeverityLabel";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AUDIT_LOGS } from "@/constants/mock-data";
import { formatTs } from "@/lib/format";

const SEVERITIES = ["all", "Info", "Warning", "Critical"];

export default function AuditLogsPage() {
  const [q, setQ] = useState("");
  const [severity, setSeverity] = useState("all");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return AUDIT_LOGS.filter((e) => {
      if (severity !== "all" && e.severity !== severity) return false;
      if (!qq) return true;
      return `${e.id} ${e.actor} ${e.action} ${e.target} ${e.ip}`.toLowerCase().includes(qq);
    });
  }, [q, severity]);

  return (
    <div className="contents">
      <PageHeader
        title="Audit Logs"
        meta="COMPLIANCE"
        desk="IT Security & Compliance Desk"
        subtitle="Login history, officer activity logs, and immutable operational audit trail."
        right={
          <Button variant="outline" className="border-muted bg-surface text-theme hover-theme h-9">
            Export audit
          </Button>
        }
      />

      <SectionPanel title="Query audit log" refCode="AUD-QRY">
        <div className="p-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="md:col-span-8">
              <Label className="text-muted text-xs uppercase tracking-wider font-semibold">
                Search
              </Label>
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Officer ID, action, target, IP address"
                className="mt-2 bg-theme border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
              />
            </div>
            <div className="md:col-span-4">
              <Label className="text-muted text-xs uppercase tracking-wider font-semibold">
                Severity
              </Label>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger className="mt-2 bg-theme border-muted text-theme focus:ring-theme">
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
            </div>
          </div>
        </div>
      </SectionPanel>

      <SectionPanel
        title="Audit trail"
        refCode="AUD-TRAIL"
        description="Immutable log of authentication and case modification events."
        count={filtered.length}
        noPadding
      >
        <div className="overflow-x-auto">
          <Table className="table-gov">
            <TableHeader>
              <TableRow className="border-muted hover:bg-transparent">
                <TableHead>Timestamp</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>IP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((e) => (
                <TableRow key={e.id} className="border-muted hover-theme">
                  <TableCell className="py-2 font-mono text-sm text-muted whitespace-nowrap">
                    {formatTs(e.ts)}
                  </TableCell>
                  <TableCell className="py-2 font-mono text-sm text-theme">{e.actor}</TableCell>
                  <TableCell className="py-2 text-sm text-muted">{e.action}</TableCell>
                  <TableCell className="py-2 font-mono text-sm text-muted">{e.target}</TableCell>
                  <TableCell className="py-2">
                    <SeverityLabel severity={e.severity} />
                  </TableCell>
                  <TableCell className="py-2 font-mono text-sm text-muted">{e.ip}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </SectionPanel>
    </div>
  );
}
