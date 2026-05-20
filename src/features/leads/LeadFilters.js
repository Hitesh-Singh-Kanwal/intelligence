"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LEAD_CATEGORIES, LEAD_STATUSES, OFFICERS } from "@/constants/mock-data";

export function LeadFilters({ value, onChange }) {
  const { query, status, category, officer } = value;

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
      <div className="md:col-span-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <Input
            value={query}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            placeholder="Search by lead ID, title, tags, source"
            className="pl-9 bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
          />
        </div>
      </div>
      <div className="md:col-span-2">
        <Select value={status} onValueChange={(v) => onChange({ ...value, status: v })}>
          <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-surface border-muted text-theme">
            <SelectItem value="all">All statuses</SelectItem>
            {LEAD_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="md:col-span-3">
        <Select value={category} onValueChange={(v) => onChange({ ...value, category: v })}>
          <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent className="bg-surface border-muted text-theme">
            <SelectItem value="all">All categories</SelectItem>
            {LEAD_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="md:col-span-2">
        <Select value={officer} onValueChange={(v) => onChange({ ...value, officer: v })}>
          <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
            <SelectValue placeholder="Officer" />
          </SelectTrigger>
          <SelectContent className="bg-surface border-muted text-theme">
            <SelectItem value="all">All officers</SelectItem>
            {OFFICERS.map((o) => (
              <SelectItem key={o.id} value={o.id}>
                {o.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

