"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function ChartGradients() {
  return (
    <defs>
      <linearGradient id="gradLeads" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.25} />
        <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="gradFlagged" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--chart-5)" stopOpacity={0.2} />
        <stop offset="100%" stopColor="var(--chart-5)" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="gradBar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={1} />
        <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0.85} />
      </linearGradient>
      <linearGradient id="gradBarH" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={1} />
        <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0.9} />
      </linearGradient>
    </defs>
  );
}

function ChartCard({ title, refCode, children, className, tall }) {
  return (
    <Card
      className={cn(
        "bg-card border-muted shadow-gov overflow-hidden rounded-lg panel-accent",
        className
      )}
    >
      <CardHeader className="pb-2 border-b border-muted bg-surface/40">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm font-semibold text-theme">{title}</CardTitle>
          {refCode ? (
            <span className="rounded-full bg-accent-theme/15 px-2 py-0.5 font-mono text-xs text-theme">
              {refCode}
            </span>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className={cn("pt-3", tall ? "h-[300px]" : "h-[260px]")}>
        {children}
      </CardContent>
    </Card>
  );
}

function ModernTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-muted bg-card px-3 py-2 shadow-gov text-sm">
      {label ? (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
          {label}
        </div>
      ) : null}
      <div className="space-y-2">
        {payload.map((p, i) => (
          <div key={p.dataKey} className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              <span className="text-muted">{p.name ?? p.dataKey}</span>
            </div>
            <span className="font-semibold tabular-nums text-theme">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const gridStroke = "var(--theme-border-muted)";
const tickFill = "var(--theme-muted)";

function renderLegend(props) {
  const { payload } = props;
  if (!payload?.length) return null;
  return (
    <div className="flex flex-wrap justify-center gap-4 pt-2 text-xs">
      {payload.map((entry, i) => (
        <div key={entry.value} className="flex items-center gap-1.5 text-muted">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: entry.color ?? COLORS[i % COLORS.length] }}
          />
          <span>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function DashboardCharts({ trend6m, statusPie, teamDistribution, themeAnalytics }) {
  const pieTotal = statusPie.reduce((s, d) => s + d.value, 0);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-2">
      <ChartCard title="6-month operational trend" refCode="CHT-01" tall>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trend6m} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
            <ChartGradients />
            <CartesianGrid stroke={gridStroke} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: tickFill, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ModernTooltip />} />
            <Legend content={renderLegend} />
            <Area
              type="monotone"
              dataKey="leads"
              name="Total leads"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              fill="url(#gradLeads)"
              dot={{ r: 3, fill: "var(--chart-1)", strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: "var(--theme-card)", strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="flagged"
              name="Flagged"
              stroke="var(--chart-5)"
              strokeWidth={2}
              fill="url(#gradFlagged)"
              dot={{ r: 3, fill: "var(--chart-5)", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Lead status distribution" refCode="CHT-02" tall>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ModernTooltip />} />
            <Legend content={renderLegend} />
            <Pie
              data={statusPie}
              dataKey="value"
              nameKey="name"
              innerRadius={72}
              outerRadius={105}
              paddingAngle={3}
              cornerRadius={6}
              stroke="var(--theme-card)"
              strokeWidth={2}
            >
              {statusPie.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <text
              x="50%"
              y="46%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-theme text-2xl font-bold"
              style={{ fill: "var(--theme-text)" }}
            >
              {pieTotal}
            </text>
            <text
              x="50%"
              y="54%"
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fill: "var(--theme-muted)", fontSize: 11 }}
            >
              Total
            </text>
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Team-wise case load" refCode="CHT-03">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={teamDistribution} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
            <ChartGradients />
            <CartesianGrid stroke={gridStroke} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="team"
              tick={{ fill: tickFill, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<ModernTooltip />} cursor={{ fill: "var(--theme-hover)" }} />
            <Bar
              dataKey="leads"
              name="Active leads"
              radius={[4, 4, 0, 0]}
              fill="var(--chart-1)"
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Threat theme signal scores" refCode="CHT-04">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={themeAnalytics}
            layout="vertical"
            margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
          >
            <ChartGradients />
            <CartesianGrid stroke={gridStroke} strokeDasharray="4 4" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: tickFill, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              type="category"
              dataKey="theme"
              tick={{ fill: tickFill, fontSize: 10 }}
              width={130}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ModernTooltip />} cursor={{ fill: "var(--theme-hover)" }} />
            <Bar
              dataKey="score"
              name="Signal score"
              radius={[0, 4, 4, 0]}
              fill="var(--chart-2)"
              maxBarSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
