import { addDays, formatISO } from "date-fns";

const now = new Date();
const iso = (d) => formatISO(d);

export const REPORTS = [
  {
    id: "RPT-2026-0519-CT-02",
    title: "CT Ops Weekly Summary",
    type: "Operational Summary",
    period: "13 May – 19 May 2026",
    status: "Ready",
    requestedBy: "DCP A. Singh",
    createdAt: iso(addDays(now, -1)),
  },
  {
    id: "RPT-2026-0516-CY-01",
    title: "Phishing Infrastructure Snapshot",
    type: "Technical Brief",
    period: "10 May – 16 May 2026",
    status: "Generating",
    requestedBy: "SI P. Rawat",
    createdAt: iso(addDays(now, -4)),
  },
  {
    id: "RPT-2026-0512-OC-03",
    title: "Organized Crime Financial Link Map",
    type: "Analyst Report",
    period: "01 Apr – 12 May 2026",
    status: "Ready",
    requestedBy: "ACP S. Bhatia",
    createdAt: iso(addDays(now, -8)),
  },
];

export const EXPORT_HISTORY = [
  { id: "EXP-0001", ts: iso(addDays(now, -1)), format: "PDF", by: "DP-SC-0217", reportId: "RPT-2026-0519-CT-02" },
  { id: "EXP-0002", ts: iso(addDays(now, -1)), format: "Excel", by: "DP-SC-0109", reportId: "RPT-2026-0512-OC-03" },
  { id: "EXP-0003", ts: iso(addDays(now, -5)), format: "PDF", by: "DP-SC-0441", reportId: "RPT-2026-0516-CY-01" },
];

