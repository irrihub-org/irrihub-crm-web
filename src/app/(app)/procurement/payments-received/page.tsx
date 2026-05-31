"use client";

import { useMemo, useState } from "react";
import { Banknote, Search, Smartphone, Wallet, Coins } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Pagination } from "@/components/finance/Pagination";
import { useCustomerPayments } from "@/hooks/useProcurement";
import { cn, formatCurrency } from "@/lib/utils";
import type { ZohoCustomerPayment } from "@/types/procurement";

const PER_PAGE = 20;

export default function PaymentsReceivedPage() {
  const { data, isLoading, isError, error } = useCustomerPayments();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [modeFilter, setModeFilter] = useState<string | null>(null);

  const payments = data?.data ?? [];

  const stats = useMemo(() => {
    let totalReceived = 0;
    let unused = 0;
    const byMode: Record<string, { count: number; total: number }> = {};
    for (const p of payments) {
      const amount = Number(p.amount ?? 0);
      totalReceived += amount;
      unused += Number(p.unused_amount ?? 0);
      const mode = p.payment_mode ?? "Unknown";
      byMode[mode] = byMode[mode] ?? { count: 0, total: 0 };
      byMode[mode].count++;
      byMode[mode].total += amount;
    }
    return { totalReceived, unused, byMode, count: payments.length };
  }, [payments]);

  const modes = useMemo(
    () => Object.entries(stats.byMode).sort((a, b) => b[1].total - a[1].total),
    [stats.byMode],
  );

  const mobileMoneyTotal = stats.byMode["Mobile Money"]?.total ?? 0;
  const mobileMoneyCount = stats.byMode["Mobile Money"]?.count ?? 0;

  const filtered = useMemo(() => {
    let rows = payments;
    if (modeFilter) rows = rows.filter((p) => (p.payment_mode ?? "Unknown") === modeFilter);
    if (query) {
      const q = query.toLowerCase();
      rows = rows.filter(
        (p) =>
          p.payment_number?.toLowerCase().includes(q) ||
          p.reference_number?.toLowerCase().includes(q) ||
          p.customer_name?.toLowerCase().includes(q) ||
          p.invoice_numbers?.toLowerCase().includes(q),
      );
    }
    return rows;
  }, [payments, modeFilter, query]);

  const lastPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const errorMessage =
    isError && typeof error === "object" && error
      ? // @ts-expect-error axios shape
        error.response?.data?.message ?? error.message ?? "Failed to load payments."
      : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Payments Received</h1>
        <p className="mt-1 text-sm text-gray-500">
          Customer payments from Zoho Inventory. Foundation for the PayGo module.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <Kpi
          label="Total Received"
          value={isLoading ? "—" : formatCurrency(stats.totalReceived)}
          sub={isLoading ? "" : `${stats.count} payments`}
          icon={<Banknote className="w-4 h-4 text-brand-600" />}
        />
        <Kpi
          label="Unused / Unapplied"
          value={isLoading ? "—" : formatCurrency(stats.unused)}
          sub="Customer credit pending allocation"
          icon={<Wallet className="w-4 h-4 text-amber-500" />}
          accent={stats.unused > 0 ? "text-amber-600" : undefined}
        />
        <Kpi
          label="Mobile Money"
          value={isLoading ? "—" : formatCurrency(mobileMoneyTotal)}
          sub={isLoading ? "" : `${mobileMoneyCount} payments`}
          icon={<Smartphone className="w-4 h-4 text-emerald-500" />}
        />
        <Kpi
          label="Payment Modes"
          value={isLoading ? "—" : String(modes.length)}
          sub={modes.slice(0, 2).map(([m]) => m).join(", ") || ""}
          icon={<Coins className="w-4 h-4 text-slate-500" />}
        />
      </div>

      {modes.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setModeFilter(null);
                setPage(1);
              }}
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                modeFilter === null
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-[color:var(--color-border)] text-gray-600 hover:bg-gray-50",
              )}
            >
              All ({stats.count})
            </button>
            {modes.map(([mode, agg]) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setModeFilter(mode);
                  setPage(1);
                }}
                className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                  modeFilter === mode
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-[color:var(--color-border)] text-gray-600 hover:bg-gray-50",
                )}
              >
                {mode} ({agg.count})
              </button>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5">
          <CardTitle>
            <Banknote className="w-4 h-4 text-brand-600" />
            Received Payments
          </CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search payment#, reference, customer…"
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
          <div className="mx-5 mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            <div className="font-medium">Couldn&apos;t reach Zoho Inventory</div>
            <div className="mt-1 text-xs">{errorMessage}</div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <Th>Date</Th>
                <Th>Payment #</Th>
                <Th>Reference</Th>
                <Th>Customer</Th>
                <Th>Invoice #</Th>
                <Th>Mode</Th>
                <Th align="right">Amount</Th>
                <Th align="right">Unused</Th>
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
                    {query || modeFilter ? "No payments match your filters." : "No payments yet."}
                  </td>
                </tr>
              )}
              {pageRows.map((p: ZohoCustomerPayment) => (
                <tr key={p.payment_id} className="hover:bg-gray-50">
                  <Td className="text-gray-600">{p.date ?? "—"}</Td>
                  <Td className="font-medium text-gray-900">{p.payment_number ?? "—"}</Td>
                  <Td className="text-gray-600">{p.reference_number ?? "—"}</Td>
                  <Td>{p.customer_name ?? "—"}</Td>
                  <Td className="text-gray-600 text-xs">{p.invoice_numbers ?? "—"}</Td>
                  <Td>
                    <ModeBadge mode={p.payment_mode ?? "Unknown"} />
                  </Td>
                  <Td align="right" className="text-gray-900 font-medium">
                    {p.amount != null
                      ? formatCurrency(Number(p.amount), p.currency_code ?? "KES")
                      : "—"}
                  </Td>
                  <Td align="right" className={cn(
                    Number(p.unused_amount ?? 0) > 0 ? "text-amber-700" : "text-gray-400",
                  )}>
                    {p.unused_amount != null
                      ? formatCurrency(Number(p.unused_amount), p.currency_code ?? "KES")
                      : "—"}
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

const modeStyles: Record<string, string> = {
  "mobile money": "bg-emerald-100 text-emerald-800",
  "bank transfer": "bg-blue-100 text-blue-800",
  cash: "bg-gray-100 text-gray-700",
  cheque: "bg-amber-100 text-amber-800",
  card: "bg-purple-100 text-purple-800",
  unknown: "bg-slate-100 text-slate-600",
};

function ModeBadge({ mode }: { mode: string }) {
  const key = mode.toLowerCase();
  const cls = modeStyles[key] ?? "bg-gray-100 text-gray-700";
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium", cls)}>
      {mode}
    </span>
  );
}

function Kpi({
  label,
  value,
  sub,
  icon,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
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
      {sub && <div className="mt-1 text-xs text-gray-500 truncate">{sub}</div>}
    </Card>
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
