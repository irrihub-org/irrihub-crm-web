"use client";

import { Users } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useLeadsStatus } from "@/hooks/useDashboard";

const colors: Record<string, string> = {
  cold: "var(--color-status-cold)",
  warm: "var(--color-status-warm)",
  hot: "var(--color-status-hot)",
  other: "var(--color-status-other)",
};

export function LeadsStatusCard() {
  const { data, isLoading } = useLeadsStatus();
  const rows = data?.breakdown ?? [];
  const total = data?.total ?? 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Users className="w-4 h-4 text-brand-600" />
          Leads Status
        </CardTitle>
      </CardHeader>

      <div className="text-3xl font-semibold text-gray-900">
        {isLoading ? "—" : total.toLocaleString()}
      </div>
      <div className="text-xs text-gray-500 mb-4">leads in total</div>

      <div className="flex h-2.5 rounded-full overflow-hidden bg-gray-100 mb-4">
        {rows.map((row) => (
          <div
            key={row.key}
            className="h-full"
            style={{ width: `${row.pct}%`, background: colors[row.key] }}
            title={`${row.label}: ${row.pct}%`}
          />
        ))}
      </div>

      <ul className="space-y-2">
        {rows.map((row) => (
          <li key={row.key} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ background: colors[row.key] }}
              />
              <span className="text-gray-700">{row.label}</span>
            </div>
            <span className="text-gray-500">{row.pct}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
