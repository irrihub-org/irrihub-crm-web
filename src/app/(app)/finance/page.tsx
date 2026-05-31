"use client";

import { useState } from "react";
import { Wallet, FileText, Receipt, CreditCard } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useFinanceStats } from "@/hooks/useFinance";
import { formatCurrency, cn } from "@/lib/utils";
import { InvoicesTable } from "@/components/finance/InvoicesTable";
import { BillsTable } from "@/components/finance/BillsTable";
import { PaymentsTable } from "@/components/finance/PaymentsTable";

type Tab = "invoices" | "bills" | "payments";

export default function FinancePage() {
  const [tab, setTab] = useState<Tab>("invoices");
  const { data: stats } = useFinanceStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Finance</h1>
        <p className="mt-1 text-sm text-gray-500">Invoices, bills, and payments synced from Zoho Books.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <KpiCard
          label="Total Revenue"
          icon={<Wallet className="w-4 h-4 text-brand-600" />}
          value={stats ? formatCurrency(stats.invoices.total) : "—"}
          sub={stats ? `${stats.invoices.count} invoices` : ""}
        />
        <KpiCard
          label="Outstanding"
          icon={<FileText className="w-4 h-4 text-amber-500" />}
          value={stats ? formatCurrency(stats.invoices.outstanding) : "—"}
          sub={stats ? `${formatCurrency(stats.invoices.paid)} paid` : ""}
        />
        <KpiCard
          label="Bills"
          icon={<Receipt className="w-4 h-4 text-slate-500" />}
          value={stats ? formatCurrency(stats.bills.total) : "—"}
          sub={stats ? `${stats.bills.count} bills` : ""}
        />
        <KpiCard
          label="Payments Made"
          icon={<CreditCard className="w-4 h-4 text-brand-600" />}
          value={stats ? formatCurrency(stats.payments.total) : "—"}
          sub={stats ? `${stats.payments.count} payments` : ""}
        />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex border-b border-[color:var(--color-border)] px-5 pt-3">
          <TabButton active={tab === "invoices"} onClick={() => setTab("invoices")}>
            Invoices {stats && <span className="ml-1 text-gray-400">({stats.invoices.count})</span>}
          </TabButton>
          <TabButton active={tab === "bills"} onClick={() => setTab("bills")}>
            Bills {stats && <span className="ml-1 text-gray-400">({stats.bills.count})</span>}
          </TabButton>
          <TabButton active={tab === "payments"} onClick={() => setTab("payments")}>
            Payments {stats && <span className="ml-1 text-gray-400">({stats.payments.count})</span>}
          </TabButton>
        </div>

        {tab === "invoices" && <InvoicesTable />}
        {tab === "bills" && <BillsTable />}
        {tab === "payments" && <PaymentsTable />}
      </Card>
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {icon}
          {label}
        </CardTitle>
      </CardHeader>
      <div className="text-2xl font-semibold text-gray-900">{value}</div>
      {sub && <div className="mt-1 text-xs text-gray-500">{sub}</div>}
    </Card>
  );
}

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors",
        active
          ? "border-brand-500 text-brand-700"
          : "border-transparent text-gray-500 hover:text-gray-700",
      )}
    >
      {children}
    </button>
  );
}
