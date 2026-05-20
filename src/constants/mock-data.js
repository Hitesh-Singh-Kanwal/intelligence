import { addDays, formatISO } from "date-fns";

export const LEAD_CATEGORIES = [
  "Terrorism",
  "Organized Crime",
  "Narcotics",
  "Cyber Crime",
  "Human Trafficking",
  "Cross-Border Threats",
];

export const LEAD_STATUSES = [
  "Active",
  "Flagged",
  "Dormant",
  "Closed",
  "Pending Review",
];

export const OFFICER_ROLES = [
  "Commissioner",
  "DCP",
  "ACP",
  "Inspector",
  "Sub-Inspector",
];

export const OFFICERS = [
  {
    id: "DP-SC-0217",
    name: "Insp. R. Mehra",
    role: "Inspector",
    unit: "Special Cell HQ",
    contact: "+91 98XXXXXX12",
  },
  {
    id: "DP-SC-0332",
    name: "SI N. Qureshi",
    role: "Sub-Inspector",
    unit: "North District Liaison",
    contact: "+91 97XXXXXX48",
  },
  {
    id: "DP-SC-0109",
    name: "ACP S. Bhatia",
    role: "ACP",
    unit: "Counter Terror Ops",
    contact: "+91 99XXXXXX06",
  },
  {
    id: "DP-SC-0441",
    name: "SI P. Rawat",
    role: "Sub-Inspector",
    unit: "Cyber Support",
    contact: "+91 96XXXXXX73",
  },
  {
    id: "DP-SC-0004",
    name: "DCP A. Singh",
    role: "DCP",
    unit: "Operations Oversight",
    contact: "+91 98XXXXXX91",
  },
];

const now = new Date();
const iso = (d) => formatISO(d);

export const LEADS = [
  {
    id: "LEAD-DPSCS-2026-0512-017",
    title: "Suspicious funds transfer pattern across shell entities",
    category: "Organized Crime",
    status: "Flagged",
    priority: "High",
    source: "FIU-IND Referral",
    location: "New Delhi",
    assignedTo: "DP-SC-0109",
    createdAt: iso(addDays(now, -18)),
    lastUpdatedAt: iso(addDays(now, -1)),
    tags: ["AML", "Shell Companies", "Cross-jurisdiction"],
    brief:
      "Multiple layered transactions observed through linked accounts with consistent round-tripping behavior. Requires verification with bank liaison and transaction narrative correlation.",
    riskSignals: ["Rapid churn", "Shared nominee details", "Multiple dormant KYC"],
  },
  {
    id: "LEAD-DPSCS-2026-0503-004",
    title: "Encrypted chat group coordinating courier drops",
    category: "Narcotics",
    status: "Active",
    priority: "Medium",
    source: "Field Intercept",
    location: "Outer Delhi",
    assignedTo: "DP-SC-0217",
    createdAt: iso(addDays(now, -27)),
    lastUpdatedAt: iso(addDays(now, -2)),
    tags: ["Courier Network", "Encrypted IM"],
    brief:
      "Intercept suggests coordination for small parcel drops using rotating couriers and coded phrases. Track handset identifiers and delivery points.",
    riskSignals: ["Device rotation", "Cash-on-delivery", "Staged pickups"],
  },
  {
    id: "LEAD-DPSCS-2026-0518-031",
    title: "Credential harvesting targeting government portals",
    category: "Cyber Crime",
    status: "Pending Review",
    priority: "Medium",
    source: "CERT-In Advisory",
    location: "Delhi NCR",
    assignedTo: "DP-SC-0441",
    createdAt: iso(addDays(now, -6)),
    lastUpdatedAt: iso(addDays(now, -1)),
    tags: ["Phishing", "Credential Stuffing"],
    brief:
      "Campaign observed using lookalike domains and SMS lures. Requires mapping of infrastructure, takedown coordination, and victim scope assessment.",
    riskSignals: ["Lookalike domains", "SMS lure", "Rapid domain churn"],
  },
  {
    id: "LEAD-DPSCS-2026-0428-112",
    title: "Potential cross-border facilitator contact chain",
    category: "Cross-Border Threats",
    status: "Dormant",
    priority: "High",
    source: "Intelligence Input",
    location: "Central Delhi",
    assignedTo: "DP-SC-0332",
    createdAt: iso(addDays(now, -45)),
    lastUpdatedAt: iso(addDays(now, -20)),
    tags: ["Facilitator", "Travel Pattern"],
    brief:
      "Contact chain indicates a possible facilitator node linked to travel and logistics coordination. Dormant due to lack of recent activity; requires re-validation.",
    riskSignals: ["Travel spikes", "Multiple SIMs", "Indirect references"],
  },
  {
    id: "LEAD-DPSCS-2026-0315-209",
    title: "Human trafficking route indicators via inter-state bus hubs",
    category: "Human Trafficking",
    status: "Closed",
    priority: "High",
    source: "Inter-Agency Coordination",
    location: "ISBT Corridor",
    assignedTo: "DP-SC-0004",
    createdAt: iso(addDays(now, -95)),
    lastUpdatedAt: iso(addDays(now, -62)),
    tags: ["Transit", "Interstate", "Shelter"],
    brief:
      "Indicators linked to bus hub recruitment and movement. Closed after joint operation and victim support handover; maintain watch for re-emergence.",
    riskSignals: ["Transit intermediaries", "Cash remittance", "Document control"],
  },
];

export const ACTIVITIES = [
  {
    id: "ACT-2026-0519-0008",
    ts: iso(addDays(now, -1)),
    leadId: "LEAD-DPSCS-2026-0512-017",
    severity: "Critical",
    title: "Risk score escalated after new transaction cluster match",
    by: "ACP S. Bhatia",
    details:
      "New cluster correlation increased confidence. Suggested immediate bank liaison request and freeze advisory review.",
  },
  {
    id: "ACT-2026-0518-0042",
    ts: iso(addDays(now, -2)),
    leadId: "LEAD-DPSCS-2026-0503-004",
    severity: "Warning",
    title: "Surveillance note logged: courier handoff point changed",
    by: "Insp. R. Mehra",
    details:
      "Pickup moved 1.8 km east. Two new couriers observed. Vehicle plate partial captured.",
  },
  {
    id: "ACT-2026-0517-0011",
    ts: iso(addDays(now, -3)),
    leadId: "LEAD-DPSCS-2026-0518-031",
    severity: "Info",
    title: "Infra mapping updated with two additional lookalike domains",
    by: "SI P. Rawat",
    details:
      "Domains registered via same reseller. TLS fingerprints match earlier campaign wave.",
  },
];

export const AUDIT_LOGS = [
  {
    id: "AUD-2026-0520-0001",
    ts: iso(addDays(now, 0)),
    actor: "DP-SC-0217",
    action: "LOGIN_SUCCESS",
    target: "Web Console",
    severity: "Info",
    ip: "10.14.22.31",
  },
  {
    id: "AUD-2026-0519-0017",
    ts: iso(addDays(now, -1)),
    actor: "DP-SC-0332",
    action: "LOGIN_FAILED",
    target: "Web Console",
    severity: "Warning",
    ip: "10.14.22.54",
  },
  {
    id: "AUD-2026-0519-0022",
    ts: iso(addDays(now, -1)),
    actor: "DP-SC-0109",
    action: "LEAD_STATUS_CHANGE",
    target: "LEAD-DPSCS-2026-0512-017",
    severity: "Critical",
    ip: "10.14.22.11",
  },
];

