"use client";

import { Bell, LayoutGrid, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { useMe } from "@/hooks/useAuth";
import { initials } from "@/lib/utils";

const labels: Record<string, string> = {
  dashboard: "Home",
  pipeline: "Sales & Marketing Pipeline",
  "field-technicians": "Field Technicians",
  "site-visits": "Site Visits",
  trainings: "Trainings",
  finance: "Finance",
  "iot-devices": "IoT Devices",
  procurement: "Procurement",
  "sales-orders": "Sales Orders",
  "purchase-orders": "Purchase Orders",
  "payments-received": "Payments Received",
  settings: "Account Settings",
  support: "Support",
};

function labelFor(segment: string): string {
  return (
    labels[segment] ??
    segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export function Topbar() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const crumbs = segments.length > 0 ? segments : ["dashboard"];
  const { data: me } = useMe();

  return (
    <header className="h-16 flex items-center justify-between px-6 lg:px-10">
      <nav className="flex items-center gap-2 text-sm text-gray-500">
        <LayoutGrid className="w-4 h-4" />
        <span>Dashboard</span>
        {crumbs.map((seg, i) => (
          <span key={seg + i} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            <span className={i === crumbs.length - 1 ? "text-gray-900 font-medium" : ""}>
              {labelFor(seg)}
            </span>
          </span>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>

        {me && (
          <div className="flex items-center gap-2.5">
            <Avatar initials={initials(me.name)} />
            <span className="text-sm font-medium text-gray-900">{me.name}</span>
          </div>
        )}
      </div>
    </header>
  );
}
