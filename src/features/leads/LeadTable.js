"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/status/StatusBadge";
import { CategoryChip } from "@/components/gov/CategoryChip";
import { PriorityBadge } from "@/components/gov/PriorityBadge";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { OFFICERS } from "@/constants/mock-data";
import { clampText, formatTs } from "@/lib/format";

function officerName(id) {
  return OFFICERS.find((o) => o.id === id)?.name ?? "Unassigned";
}

function SortHeader({ label, active, dir, onClick }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted hover:text-theme"
      onClick={onClick}
    >
      {label}
      {active ? (dir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />) : null}
    </button>
  );
}

export function LeadTable({ leads }) {
  const [sortKey, setSortKey] = useState("lastUpdatedAt");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const sorted = useMemo(() => {
    const copy = [...leads];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      const dir = sortDir === "asc" ? 1 : -1;
      return av > bv ? dir : -dir;
    });
    return copy;
  }, [leads, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paged = useMemo(() => sorted.slice((page - 1) * pageSize, page * pageSize), [sorted, page]);

  function toggleSort(next) {
    if (sortKey === next) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(next);
      setSortDir("desc");
    }
    setPage(1);
  }

  const rangeStart = sorted.length ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(page * pageSize, sorted.length);

  return (
    <SectionPanel
      title="Case registry"
      refCode="REG-MAIN"
      description="Sortable index of intelligence leads. Select a row to open the case dossier."
      count={sorted.length}
      noPadding
      right={
        <span className="text-sm text-muted tabular-nums">
          Showing {rangeStart}–{rangeEnd} of {sorted.length}
        </span>
      }
    >
      <div className="overflow-x-auto">
        <Table className="table-gov">
          <TableHeader>
            <TableRow className="border-muted hover:bg-transparent">
              <TableHead>Case reference</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>
                <SortHeader
                  label="Status"
                  active={sortKey === "status"}
                  dir={sortDir}
                  onClick={() => toggleSort("status")}
                />
              </TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Investigating officer</TableHead>
              <TableHead>
                <SortHeader
                  label="Last updated"
                  active={sortKey === "lastUpdatedAt"}
                  dir={sortDir}
                  onClick={() => toggleSort("lastUpdatedAt")}
                />
              </TableHead>
              <TableHead>Summary</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((l) => (
              <TableRow key={l.id} className="border-muted hover-theme">
                <TableCell className="py-2 min-w-[200px]">
                  <Link href={`/leads/${encodeURIComponent(l.id)}`} className="block group">
                    <div className="text-sm font-medium text-theme group-hover:underline">
                      {clampText(l.title, 52)}
                    </div>
                    <div className="mt-1 font-mono text-sm text-muted">{l.id}</div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {l.tags?.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="text-xs rounded border border-muted bg-theme px-1.5 py-0.5 text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                </TableCell>
                <TableCell className="py-2">
                  <CategoryChip label={l.category} />
                </TableCell>
                <TableCell className="py-2">
                  <StatusBadge status={l.status} />
                </TableCell>
                <TableCell className="py-2">
                  <PriorityBadge priority={l.priority} />
                </TableCell>
                <TableCell className="py-2 text-sm text-theme">{officerName(l.assignedTo)}</TableCell>
                <TableCell className="py-2 font-mono text-sm text-muted whitespace-nowrap">
                  {formatTs(l.lastUpdatedAt)}
                </TableCell>
                <TableCell className="py-2 max-w-[220px]">
                  <p className="text-xs text-muted leading-relaxed line-clamp-3">
                    {clampText(l.brief, 140)}
                  </p>
                </TableCell>
              </TableRow>
            ))}
            {!paged.length ? (
              <TableRow className="border-muted">
                <TableCell colSpan={7} className="py-12 text-center">
                  <div className="text-sm text-theme font-medium">No matching records</div>
                  <div className="mt-1 text-xs text-muted">
                    Adjust filters or search criteria to view cases.
                  </div>
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-muted bg-surface/50 px-4 py-2.5">
        <div className="text-sm text-muted font-mono">
          Page {page} / {totalPages}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-muted bg-surface text-theme hover-theme h-8"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-muted bg-surface text-theme hover-theme h-8"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </SectionPanel>
  );
}
