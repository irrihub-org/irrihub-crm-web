"use client";

import { Users, Activity, HardHat } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { MonthlyRevenueChart } from "@/components/dashboard/MonthlyRevenueChart";
import { LeadsStatusCard } from "@/components/dashboard/LeadsStatusCard";
import { AvailableTechniciansList } from "@/components/dashboard/AvailableTechniciansList";
import { SalesPipelineTable } from "@/components/dashboard/SalesPipelineTable";
import { useStats } from "@/hooks/useDashboard";
import { useMe } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { data: me } = useMe();
  const { data: stats } = useStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Hello, {me?.name ?? "—"}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome to the IrriHub Unified Farmer Lifecycle Platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          label="Total Farmers"
          value={stats?.total_farmers.value ?? 0}
          deltaPct={stats?.total_farmers.delta_pct ?? 0}
          spark={stats?.total_farmers.spark ?? []}
          icon={<Users className="w-4 h-4 text-brand-600" />}
          sparkColor="#7cb342"
        />
        <StatCard
          label="Active IoT Devices"
          value={stats?.active_iot_devices.value ?? 0}
          deltaPct={stats?.active_iot_devices.delta_pct ?? 0}
          spark={stats?.active_iot_devices.spark ?? []}
          icon={<Activity className="w-4 h-4 text-amber-500" />}
          sparkColor="#f59e0b"
        />
        <StatCard
          label="Field Technicians"
          value={stats?.field_technicians.value ?? 0}
          deltaPct={stats?.field_technicians.delta_pct ?? 0}
          spark={stats?.field_technicians.spark ?? []}
          icon={<HardHat className="w-4 h-4 text-slate-500" />}
          sparkColor="#64748b"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <MonthlyRevenueChart />
        <LeadsStatusCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <SalesPipelineTable />
        </div>
        <AvailableTechniciansList />
      </div>
    </div>
  );
}
