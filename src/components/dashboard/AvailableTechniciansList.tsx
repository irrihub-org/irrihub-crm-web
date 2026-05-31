"use client";

import { HardHat } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { TechnicianStatusPill } from "@/components/ui/StatusBadge";
import { useTechnicians } from "@/hooks/useDashboard";

export function AvailableTechniciansList() {
  const { data, isLoading } = useTechnicians();
  const rows = data?.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <HardHat className="w-4 h-4 text-brand-600" />
          Available Technicians
        </CardTitle>
      </CardHeader>

      {isLoading && <div className="text-xs text-gray-400">Loading…</div>}

      {!isLoading && rows.length === 0 && (
        <div className="text-xs text-gray-400 py-6 text-center">No technicians yet.</div>
      )}

      <ul className="space-y-2.5">
        {rows.map((t) => (
          <li key={t.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar initials={t.initials || "?"} size="sm" />
              <span className="text-sm text-gray-800 truncate">{t.name}</span>
            </div>
            <TechnicianStatusPill status={t.status} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
