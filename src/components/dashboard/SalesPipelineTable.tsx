"use client";

import Link from "next/link";
import { LineChart, ChevronDown } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { StageBadge } from "@/components/ui/StatusBadge";
import { usePipeline } from "@/hooks/useDashboard";
import type { LeadSource } from "@/types/dashboard";

const sourceLabel: Record<LeadSource, string> = {
  shopify: "Shopify",
  webflow: "Webflow",
  ussd: "USSD",
  zoho: "Zoho",
  manual: "Manual",
};

export function SalesPipelineTable() {
  const { data, isLoading } = usePipeline(10);
  const rows = data?.data ?? [];

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between p-5">
        <CardTitle>
          <LineChart className="w-4 h-4 text-brand-600" />
          Sales Pipeline
        </CardTitle>
        <Link href="/pipeline" className="text-xs text-blue-600 hover:underline">
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <Th>
                Farmer ID
                <ChevronDown className="w-3 h-3 inline ml-1" />
              </Th>
              <Th>Farmer Name</Th>
              <Th>Phone</Th>
              <Th>Life Cycle Stage</Th>
              <Th>Source Channel</Th>
              <Th>Assigned Sales Rep</Th>
              <Th>Days in Stage</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-border)]">
            {isLoading && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-gray-400 text-xs">
                  Loading…
                </td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-400 text-xs">
                  No farmers in the pipeline yet.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <Td className="font-medium text-gray-900">{row.id}</Td>
                <Td>{row.name}</Td>
                <Td className="text-gray-600">{row.phone}</Td>
                <Td>
                  <StageBadge stage={row.stage} />
                </Td>
                <Td className="text-gray-600">{sourceLabel[row.source] ?? row.source}</Td>
                <Td className="text-gray-600">{row.assignee ?? "—"}</Td>
                <Td className="text-gray-500 text-xs">{row.last_activity_label ?? "—"}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left px-5 py-3 font-medium">{children}</th>;
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-4 ${className ?? ""}`}>{children}</td>;
}
