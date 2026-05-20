"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { OFFICERS, OFFICER_ROLES } from "@/constants/mock-data";

export default function UserManagementPage() {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return OFFICERS.filter((o) => {
      if (role !== "all" && o.role !== role) return false;
      if (!qq) return true;
      return `${o.id} ${o.name} ${o.role} ${o.unit}`.toLowerCase().includes(qq);
    });
  }, [q, role]);

  return (
    <div className="contents">
      <PageHeader
        title="User Management"
        meta="PERSONNEL"
        subtitle="Officer directory, role assignment, and permission posture for Special Cell operations."
        right={
          <Button className="btn-primary">
            Add officer
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="bg-card border-muted xl:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-theme">Officer registry</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-b border-muted p-4">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                <div className="md:col-span-7">
                  <Label className="text-muted">Search</Label>
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Officer ID, name, unit"
                    className="mt-2 bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                  />
                </div>
                <div className="md:col-span-5">
                  <Label className="text-muted">Role</Label>
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger className="mt-2 bg-surface border-muted text-theme focus:ring-theme">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent className="bg-surface border-muted text-theme">
                      <SelectItem value="all">All roles</SelectItem>
                      {OFFICER_ROLES.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-muted">
                    <TableHead className="text-muted">Officer</TableHead>
                    <TableHead className="text-muted">Role</TableHead>
                    <TableHead className="text-muted">Unit</TableHead>
                    <TableHead className="text-muted">Contact</TableHead>
                    <TableHead className="text-muted">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((o) => (
                    <TableRow key={o.id} className="border-muted hover-theme">
                      <TableCell className="py-2">
                        <div className="text-sm font-medium text-theme">{o.name}</div>
                        <div className="text-xs text-muted">{o.id}</div>
                      </TableCell>
                      <TableCell className="py-2 text-sm text-muted">{o.role}</TableCell>
                      <TableCell className="py-2 text-sm text-muted">{o.unit}</TableCell>
                      <TableCell className="py-2 text-sm text-muted">{o.contact}</TableCell>
                      <TableCell className="py-2">
                        <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
                          Assign role
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="bg-card border-muted">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-theme">Hierarchy mapping</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-lg border border-muted bg-surface p-3">
                <div className="text-xs text-muted">Commissioner</div>
                <div className="mt-1 text-theme font-medium">Policy & Oversight</div>
              </div>
              <div className="rounded-lg border border-muted bg-surface p-3">
                <div className="text-xs text-muted">DCP → ACP</div>
                <div className="mt-1 text-theme font-medium">Operational command chain</div>
              </div>
              <div className="rounded-lg border border-muted bg-surface p-3">
                <div className="text-xs text-muted">Inspector → SI</div>
                <div className="mt-1 text-theme font-medium">Execution & field coordination</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-muted">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-theme">Permissions overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted">Case export</span>
                <span className="text-theme">Restricted</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">Status escalation</span>
                <span className="text-theme">Role-based</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">User administration</span>
                <span className="text-theme">DCP/Commissioner</span>
              </div>
              <div className="rounded-lg border border-muted bg-surface p-3 text-xs text-muted">
                Permission logic is intentionally UI-only in this frontend build.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

