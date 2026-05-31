"use client";

import { useState } from "react";
import { usePayments } from "@/hooks/useFinance";
import { formatCurrency } from "@/lib/utils";
import { Pagination } from "./Pagination";

export function PaymentsTable() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = usePayments(page);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <Th>Payment #</Th>
              <Th>Bill</Th>
              <Th>Vendor</Th>
              <Th>Date</Th>
              <Th>Method</Th>
              <Th align="right">Amount</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-border)]">
            {isLoading && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-400 text-xs">
                  Loading…
                </td>
              </tr>
            )}
            {!isLoading && data?.data.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-gray-400 text-xs">
                  No payments.
                </td>
              </tr>
            )}
            {data?.data.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <Td className="font-medium text-gray-900">{p.payment_number ?? `#${p.id}`}</Td>
                <Td className="text-gray-600">{p.bill?.bill_number ?? `Bill #${p.bill_id}`}</Td>
                <Td className="text-gray-600">{p.bill?.vendor_id ?? "—"}</Td>
                <Td className="text-gray-600">{p.payment_date}</Td>
                <Td className="text-gray-600">{p.payment_mode ?? "—"}</Td>
                <Td align="right" className="text-gray-900">
                  {formatCurrency(Number(p.amount))}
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
