import { addDays, formatISO } from "date-fns";

const now = new Date();
const iso = (d) => formatISO(d);

export const LEAD_TIMELINE = [
  {
    id: "TL-0001",
    ts: iso(addDays(now, -7)),
    type: "Update",
    title: "Briefing updated with corroborating input",
    by: "ACP S. Bhatia",
    details:
      "Cross-checked transaction narrative with branch liaison notes. Added cluster identifiers for follow-up.",
  },
  {
    id: "TL-0002",
    ts: iso(addDays(now, -5)),
    type: "Assignment",
    title: "Officer assignment confirmed",
    by: "DCP A. Singh",
    details: "Assigned to CT Ops desk for primary triage and coordination.",
  },
  {
    id: "TL-0003",
    ts: iso(addDays(now, -2)),
    type: "Evidence",
    title: "Attachment added: summary memo",
    by: "Insp. R. Mehra",
    details: "Uploaded field summary memo (redacted) for review.",
  },
];

export const ATTACHMENTS = [
  {
    id: "ATT-01",
    name: "Field Summary Memo (Redacted).pdf",
    type: "PDF",
    size: "384 KB",
    addedAt: iso(addDays(now, -2)),
  },
  {
    id: "ATT-02",
    name: "Transaction Cluster Notes.xlsx",
    type: "Excel",
    size: "212 KB",
    addedAt: iso(addDays(now, -6)),
  },
];

export const STATUS_HISTORY = [
  { id: "SH-01", ts: iso(addDays(now, -18)), status: "Pending Review" },
  { id: "SH-02", ts: iso(addDays(now, -16)), status: "Active" },
  { id: "SH-03", ts: iso(addDays(now, -7)), status: "Flagged" },
];

