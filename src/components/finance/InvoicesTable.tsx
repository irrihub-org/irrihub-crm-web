"use client";

import { useState } from "react";
import { useInvoices } from "@/hooks/useFinance";
import { formatCurrency } from "@/lib/utils";
import { Pagination } from "./Pagination";
import { StatusPill } from "./StatusPill";

export function InvoicesTable() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useInvoices(page);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <Th>Invoice #</Th>
              <Th>Customer</Th>
              <Th>Date</Th>
              <Th>Due</Th>
              <Th>Status</Th>
              <Th align="right">Total</Th>
              <Th align="right">Balance</Th>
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
            {!isLoading && data?.data.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-400 text-xs">
                  No invoices.
                </td>
              </tr>
            )}
            {data?.data.map((inv) => (
              <tr key={inv.id} className="hover:bg-gray-50">
                <Td className="font-medium text-gray-900">{inv.invoice_number ?? `#${inv.id}`}</Td>
                <Td>{inv.customer_name}</Td>
                <Td className="text-gray-600">{inv.invoice_date}</Td>
                <Td className="text-gray-600">{inv.due_date ?? "—"}</Td>
                <Td><StatusPill status={inv.status} /></Td>
                <Td align="right" className="text-gray-900">
                  {formatCurrency(Number(inv.total), inv.currency_code)}
                </Td>
                <Td align="right" className="text-gray-700">
                  {formatCurrency(Number(inv.balance), inv.currency_code)}
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && (
        <Pagination
          currentPage={data.current_page}
          lastPage={data.last_page}
          total={data.total}
          perPage={data.per_page}
          onChange={setPage}
        />
      )}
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
