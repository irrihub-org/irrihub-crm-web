"use client";

import { useMemo, useState } from "react";
import { ClipboardList, Search, CheckCircle2, Clock, Package } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Pagination } from "@/components/finance/Pagination";
import { StatusPill } from "@/components/finance/StatusPill";
import { useSalesOrders } from "@/hooks/useProcurement";
import { cn, formatCurrency } from "@/lib/utils";
import type { ZohoSalesOrder } from "@/types/procurement";

const PER_PAGE = 20;

export default function SalesOrdersPage() {
  const { data, isLoading, isError, error } = useSalesOrders();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const orders = data?.data ?? [];

  const stats = useMemo(() => {
    let total = 0;
    let confirmed = 0;
    let toPack = 0;
    let closed = 0;
    for (const o of orders) {
      total += Number(o.total ?? 0);
      const s = (o.status ?? "").toLowerCase();
      if (s === "confirmed") confirmed++;
      else if (s === "closed") closed++;
      const pack = (o.packing_status ?? "").toLowerCase();
      if (pack === "tobepacked" || pack === "to_be_packed") toPack++;
    }
    return { total, confirmed, toPack, closed };
  }, [orders]);

  const filtered = useMemo(() => {
    if (!query) return orders;
    const q = query.toLowerCase();
    return orders.filter(
      (o) =>
        o.salesorder_number?.toLowerCase().includes(q) ||
        o.reference_number?.toLowerCase().includes(q) ||
        o.customer_name?.toLowerCase().includes(q) ||
        o.status?.toLowerCase().includes(q),
    );
  }, [orders, query]);

  const lastPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const errorMessage =
    isError && typeof error === "object" && error
      ? // @ts-expect-error axios shape
        error.response?.data?.message ?? error.message ?? "Failed to load sales orders."
      : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Sales Orders</h1>
        <p className="mt-1 text-sm text-gray-500">Customer orders synced from Zoho Inventory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <Kpi
          label="Total Orders"
          value={isLoading ? "—" : orders.length.toLocaleString()}
          icon={<ClipboardList className="w-4 h-4 text-brand-600" />}
        />
        <Kpi
          label="Order Value"
          value={isLoading ? "—" : formatCurrency(stats.total)}
          icon={<Package className="w-4 h-4 text-slate-500" />}
        />
        <Kpi
          label="Confirmed"
          value={isLoading ? "—" : stats.confirmed.toLocaleString()}
          icon={<CheckCircle2 className="w-4 h-4 text-emerald-500" />}
        />
        <Kpi
          label="To Be Packed"
          value={isLoading ? "—" : stats.toPack.toLocaleString()}
          icon={<Clock className="w-4 h-4 text-amber-500" />}
          accent={stats.toPack > 0 ? "text-amber-600" : undefined}
        />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5">
          <CardTitle>
            <ClipboardList className="w-4 h-4 text-brand-600" />
            Orders
          </CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search SO#, reference, customer…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-gray-50 border border-gray-200 text-sm placeholder:text-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        {errorMessage && (
          <ErrorBanner message={errorMessage} />
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <Th>Date</Th>
                <Th>SO #</Th>
                <Th>Reference</Th>
                <Th>Customer</Th>
                <Th>Status</Th>
                <Th>Invoiced</Th>
                <Th>Shipped</Th>
                <Th align="right">Total</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--color-border)]">
              {isLoading && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-gray-400 text-xs">
                    Loading from Zoho Inventory… (first load can take a few seconds)
                  </td>
                </tr>
              )}
              {!isLoading && !isError && filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-gray-400 text-xs">
                    {query ? "No orders match your search." : "No sales orders found."}
                  </td>
                </tr>
              )}
              {pageRows.map((o: ZohoSalesOrder) => (
                <tr key={o.salesorder_id} className="hover:bg-gray-50">
                  <Td className="text-gray-600">{o.date ?? "—"}</Td>
                  <Td className="font-medium text-gray-900">{o.salesorder_number}</Td>
                  <Td className="text-gray-600">{o.reference_number ?? "—"}</Td>
                  <Td>{o.customer_name ?? "—"}</Td>
                  <Td>{o.status ? <StatusPill status={o.status} /> : "—"}</Td>
                  <Td className="text-gray-600 text-xs">{labelize(o.invoiced_status)}</Td>
                  <Td className="text-gray-600 text-xs">{labelize(o.shipped_status)}</Td>
                  <Td align="right" className="text-gray-900">
                    {o.total != null ? formatCurrency(Number(o.total), o.currency_code ?? "KES") : "—"}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!isLoading && !isError && filtered.length > PER_PAGE && (
          <Pagination
            currentPage={currentPage}
            lastPage={lastPage}
            total={filtered.length}
            perPage={PER_PAGE}
            onChange={setPage}
          />
        )}
      </Card>
    </div>
  );
}

function labelize(v?: string): string {
  if (!v) return "—";
  return v.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function Kpi({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  accent?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {icon}
          {label}
        </CardTitle>
      </CardHeader>
      <div className={cn("text-2xl font-semibold text-gray-900", accent)}>{value}</div>
    </Card>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="mx-5 mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
      <div className="font-medium">Couldn&apos;t reach Zoho Inventory</div>
      <div className="mt-1 text-xs">{message}</div>
    </div>
  );
}

function Th({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "right" }) {
  return <th className={`px-5 py-3 font-medium text-${align}`}>{children}</th>;
}

function Td({
  children,
  className,
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right";
}) {
  return <td className={`px-5 py-3 text-${align} ${className ?? ""}`}>{children}</td>;
}
