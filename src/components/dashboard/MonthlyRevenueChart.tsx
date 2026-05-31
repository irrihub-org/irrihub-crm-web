"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Dropdown } from "@/components/ui/Dropdown";
import { useMonthlyRevenue } from "@/hooks/useDashboard";
import { formatCurrency } from "@/lib/utils";

const RANGE_OPTIONS = [
  { value: 3, label: "Last 3 months" },
  { value: 6, label: "Last 6 months" },
  { value: 12, label: "Last 12 months" },
  { value: 24, label: "Last 24 months" },
];

export function MonthlyRevenueChart() {
  const [months, setMonths] = useState<number>(6);
  const { data, isLoading } = useMonthlyRevenue(months);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>
          <Activity className="w-4 h-4 text-brand-600" />
          Monthly Revenue
        </CardTitle>
        <Dropdown value={months} options={RANGE_OPTIONS} onChange={setMonths} />
      </CardHeader>

      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="text-3xl font-semibold text-gray-900">
            {isLoading ? "—" : formatCurrency(data?.total ?? 0, data?.currency ?? "KES")}
          </div>
          <div className="mt-1 text-xs font-medium text-brand-600">
            +{(data?.delta_pct ?? 0).toFixed(0)}% this month
          </div>
        </div>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data?.series ?? []} margin={{ top: 4, right: 0, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
            <Tooltip
              cursor={{ fill: "rgba(124, 179, 66, 0.06)" }}
              contentStyle={{ borderRadius: 8, fontSize: 12 }}
              formatter={(v) => formatCurrency(Number(v))}
            />
            <Bar dataKey="amount" radius={[6, 6, 0, 0]} fill="#7cb342" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
