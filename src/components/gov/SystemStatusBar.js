"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";

const ITEMS = [
  { label: "Secure channel", value: "Active" },
  { label: "MFA", value: "Enforced" },
  { label: "Audit", value: "Recording" },
  { label: "Registry", value: "Synced" },
];

export function SystemStatusBar() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="border-b border-muted bg-theme">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs shrink-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
          {ITEMS.map((item) => (
            <span key={item.label}>
              {item.label}: <span className="font-medium text-theme">{item.value}</span>
            </span>
          ))}
        </div>
        {now ? (
          <span className="font-mono text-muted tabular-nums">
            Console (IST): {format(now, "dd MMM yyyy, HH:mm")}
          </span>
        ) : null}
      </div>
    </div>
  );
}
