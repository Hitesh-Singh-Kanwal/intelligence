"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { LEADS } from "@/constants/mock-data";
import { LeadFilters } from "@/features/leads/LeadFilters";
import { LeadTable } from "@/features/leads/LeadTable";

export default function LeadsPage() {
  const [filters, setFilters] = useState({
    query: "",
    status: "all",
    category: "all",
    officer: "all",
  });

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return LEADS.filter((l) => {
      if (filters.status !== "all" && l.status !== filters.status) return false;
      if (filters.category !== "all" && l.category !== filters.category) return false;
      if (filters.officer !== "all" && l.assignedTo !== filters.officer) return false;
      if (!q) return true;
      const hay = [
        l.id,
        l.title,
        l.category,
        l.status,
        l.source,
        l.location,
        ...(l.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [filters]);

  return (
    <div className="contents">
      <PageHeader
        title="Lead Management"
        meta="CASE-REGISTRY"
        desk="Registry & Triage Desk"
        subtitle="Filter, triage, and assign intelligence leads. All modifications are recorded in the central audit trail."
        right={
          <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
            Export view
          </Button>
        }
      />

      <SectionPanel
        title="Search & filters"
        refCode="FLT-01"
        description="Narrow the case registry by status, category, or investigating officer."
      >
        <div className="p-3">
          <LeadFilters value={filters} onChange={setFilters} />
        </div>
      </SectionPanel>

      <LeadTable leads={filtered} />
    </div>
  );
}

