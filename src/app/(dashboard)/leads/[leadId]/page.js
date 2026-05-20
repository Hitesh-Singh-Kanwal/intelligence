"use client";

import { useMemo, useState } from "react";
import { notFound, useParams } from "next/navigation";
import { Paperclip, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/page/PageHeader";
import { StatusBadge } from "@/components/status/StatusBadge";
import { DataField } from "@/components/gov/DataField";
import { MetaGrid } from "@/components/gov/MetaGrid";
import { PriorityBadge } from "@/components/gov/PriorityBadge";
import { RefTag } from "@/components/gov/RefTag";
import { SectionPanel } from "@/components/gov/SectionPanel";
import { Timeline } from "@/components/timeline/Timeline";
import { LEADS, OFFICERS } from "@/constants/mock-data";
import { clampText, formatTs } from "@/lib/format";
import { ATTACHMENTS, LEAD_TIMELINE, STATUS_HISTORY } from "@/features/leads/LeadDetailMock";

function officerName(id) {
  return OFFICERS.find((o) => o.id === id)?.name ?? "Unassigned";
}

export default function LeadDetailPage() {
  const params = useParams();
  const leadId = decodeURIComponent(params.leadId);
  const lead = useMemo(() => LEADS.find((l) => l.id === leadId), [leadId]);
  const [assignee, setAssignee] = useState(lead?.assignedTo ?? "unassigned");
  const [notes, setNotes] = useState("");

  if (!lead) return notFound();

  return (
    <div className="contents">
      <PageHeader
        title="Case dossier"
        meta={lead.id}
        desk="Counter Terror Operations Desk"
        subtitle={`${lead.category} • ${lead.location} • Source: ${lead.source}`}
        right={
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-muted bg-surface text-theme hover-theme">
              Escalate
            </Button>
            <Button className="btn-primary">
              Update status
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SectionPanel
          title={lead.title}
          refCode="DOS-MAIN"
          description={`Opened ${formatTs(lead.createdAt)} • Last updated ${formatTs(lead.lastUpdatedAt)}`}
          className="xl:col-span-2"
          right={
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={lead.status} />
              <PriorityBadge priority={lead.priority} />
            </div>
          }
        >
          <div className="p-4 space-y-4">
            <div className="briefing-doc rounded-md border border-muted p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Intelligence briefing (restricted)
                </div>
                <RefTag>BRF-01</RefTag>
              </div>
              <div className="mt-3 text-sm text-theme leading-relaxed">{lead.brief}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {lead.riskSignals?.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-md border border-muted bg-danger-theme/10 px-2 py-1 text-xs text-danger"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <Tabs defaultValue="timeline" className="w-full">
              <TabsList className="bg-surface border border-muted">
                <TabsTrigger value="timeline">Activity timeline</TabsTrigger>
                <TabsTrigger value="attachments">Evidence attachments</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline" className="mt-4">
                <Timeline
                  items={LEAD_TIMELINE}
                  render={(item) => (
                    <div className="rounded-lg border border-muted bg-surface p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-theme truncate">
                            {item.title}
                          </div>
                          <div className="mt-1 text-xs text-muted">
                            {item.type} • {item.by} • {formatTs(item.ts)}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-muted">
                        {clampText(item.details, 180)}
                      </div>
                    </div>
                  )}
                />
              </TabsContent>

              <TabsContent value="attachments" className="mt-4">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {ATTACHMENTS.map((a) => (
                    <div key={a.id} className="rounded-lg border border-muted bg-surface p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-theme truncate">
                            {a.name}
                          </div>
                          <div className="mt-1 text-xs text-muted">
                            {a.type} • {a.size} • Added {formatTs(a.addedAt)}
                          </div>
                        </div>
                        <Paperclip className="h-4 w-4 text-muted" />
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button variant="outline" className="border-muted bg-card text-theme hover-theme">
                          Preview
                        </Button>
                        <Button variant="outline" className="border-muted bg-card text-theme hover-theme">
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="notes" className="mt-4 space-y-3">
                <div className="text-sm text-muted">
                  Notes are stored locally in this frontend-only build.
                </div>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add operational notes, next actions, or follow-ups..."
                  className="min-h-[140px] bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                />
                <div className="flex justify-end">
                  <Button className="btn-primary">Save note</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </SectionPanel>

        <div className="space-y-4">
          <SectionPanel title="Assignment" refCode="ASN-01" description="Investigating officer and desk routing.">
            <div className="p-4 space-y-3">
              <div className="text-xs text-muted">Assigned officer</div>
              <Select value={assignee} onValueChange={setAssignee}>
                <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
                  <SelectValue placeholder="Select officer" />
                </SelectTrigger>
                <SelectContent className="bg-surface border-muted text-theme">
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  {OFFICERS.map((o) => (
                    <SelectItem key={o.id} value={o.id}>
                      {o.name} • {o.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="rounded-lg border border-muted bg-surface p-3">
                <div className="text-xs text-muted">Current</div>
                <div className="mt-1 text-sm text-theme">{officerName(lead.assignedTo)}</div>
                <div className="mt-1 text-xs text-muted">Proposed: {officerName(assignee)}</div>
              </div>
              <Button className="w-full btn-primary">
                Apply assignment
              </Button>
            </div>
          </SectionPanel>

          <SectionPanel title="Case metadata" refCode="META-02">
            <div className="p-4">
              <MetaGrid cols={2}>
                <DataField label="Priority" value={lead.priority} />
                <DataField label="Category" value={lead.category} />
                <DataField label="Location" value={lead.location} />
                <DataField label="Source" value={lead.source} />
                <DataField label="Case ID" value={lead.id} mono />
                <DataField label="Reporting unit" value="Special Cell HQ" />
              </MetaGrid>
            </div>
          </SectionPanel>

          <SectionPanel title="Status history" refCode="STS-03" count={STATUS_HISTORY.length}>
            <div className="p-4 space-y-3">
              {STATUS_HISTORY.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 border-b border-muted pb-2 last:border-0 last:pb-0"
                >
                  <StatusBadge status={s.status} />
                  <div className="font-mono text-sm text-muted">{formatTs(s.ts)}</div>
                </div>
              ))}
            </div>
          </SectionPanel>
        </div>
      </div>
    </div>
  );
}

