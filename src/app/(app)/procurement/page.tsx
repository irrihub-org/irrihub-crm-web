"use client";

import { useMemo, useState } from "react";
import { Boxes, Package, AlertTriangle, XCircle, Search } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useInventoryItems } from "@/hooks/useProcurement";
import { formatCurrency, cn } from "@/lib/utils";
import { Pagination } from "@/components/finance/Pagination";
import type {
  ProcurementStats,
  StockLevel,
  ZohoInventoryItem,
} from "@/types/procurement";

const PER_PAGE = 20;

function computeStockLevel(item: ZohoInventoryItem): StockLevel {
  const onHand = Number(item.stock_on_hand ?? NaN);
  const reorder = Number(item.reorder_level ?? NaN);
  if (Number.isNaN(onHand)) return "unknown";
  if (onHand <= 0) return "out_of_stock";
  if (!Number.isNaN(reorder) && reorder > 0 && onHand < reorder) return "low_stock";
  return "in_stock";
}

function aggregate(items: ZohoInventoryItem[]): ProcurementStats {
  let stockValue = 0;
  let lowStock = 0;
  let outOfStock = 0;
  for (const item of items) {
    const onHand = Number(item.stock_on_hand ?? 0);
    const rate = Number(item.purchase_rate ?? item.rate ?? 0);
    if (!Number.isNaN(onHand) && !Number.isNaN(rate)) stockValue += onHand * rate;
    const level = computeStockLevel(item);
    if (level === "low_stock") lowStock++;
    if (level === "out_of_stock") outOfStock++;
  }
  return { totalItems: items.length, stockValue, lowStock, outOfStock };
}

export default function ProcurementPage() {
  const { data, isLoading, isError, error } = useInventoryItems();
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  const items = data?.data ?? [];
  const stats = useMemo(() => aggregate(items), [items]);

  const filtered = useMemo(() => {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter(
      (i) =>
        i.name?.toLowerCase().includes(q) ||
        i.sku?.toLowerCase().includes(q) ||
        i.category_name?.toLowerCase().includes(q) ||
        i.vendor_name?.toLowerCase().includes(q),
    );
  }, [items, query]);

  const lastPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const errorMessage =
    isError && typeof error === "object" && error
      ? // @ts-expect-error - axios shape
        error.response?.data?.message ?? error.message ?? "Failed to load inventory."
      : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Procurement</h1>
        <p className="mt-1 text-sm text-gray-500">
          Inventory levels and stock status from Zoho Inventory.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <KpiCard
          label="Total Items"
          value={isLoading ? "—" : stats.totalItems.toLocaleString()}
          icon={<Boxes className="w-4 h-4 text-brand-600" />}
        />
        <KpiCard
          label="Stock Value"
          value={isLoading ? "—" : formatCurrency(stats.stockValue)}
          icon={<Package className="w-4 h-4 text-slate-500" />}
        />
        <KpiCard
          label="Low Stock"
          value={isLoading ? "—" : stats.lowStock.toLocaleString()}
          icon={<AlertTriangle className="w-4 h-4 text-amber-500" />}
          accent={stats.lowStock > 0 ? "text-amber-600" : undefined}
        />
        <KpiCard
          label="Out of Stock"
          value={isLoading ? "—" : stats.outOfStock.toLocaleString()}
          icon={<XCircle className="w-4 h-4 text-red-500" />}
          accent={stats.outOfStock > 0 ? "text-red-600" : undefined}
        />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5">
          <CardTitle>
            <Boxes className="w-4 h-4 text-brand-600" />
            Inventory
          </CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, SKU, vendor…"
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
            <div className="mt-2 text-xs text-red-600/80">
              Make sure <code>ZOHO_CLIENT_ID</code>, <code>ZOHO_CLIENT_SECRET</code>,{" "}
              <code>ZOHO_INVENTORY_REFRESH_TOKEN</code>, and <code>ZOHO_ORG_ID</code> are set
              in the Laravel <code>.env</code>.
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <Th>Item</Th>
                <Th>Category</Th>
                <Th align="right">On Hand</Th>
                <Th align="right">Available</Th>
                <Th align="right">Reorder Lvl</Th>
                <Th>Status</Th>
                <Th>Vendor</Th>
                <Th align="right">Rate</Th>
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
                    {query ? "No items match your search." : "No items in inventory."}
                  </td>
                </tr>
              )}
              {pageRows.map((item) => {
                const level = computeStockLevel(item);
                const rate = Number(item.rate ?? item.purchase_rate ?? 0);
                return (
                  <tr key={item.item_id} className="hover:bg-gray-50">
                    <Td>
                      <div className="font-medium text-gray-900">{item.name}</div>
                      {item.sku && <div className="text-xs text-gray-500">{item.sku}</div>}
                    </Td>
                    <Td className="text-gray-600">{item.category_name ?? "—"}</Td>
                    <Td align="right" className="text-gray-900">
                      {fmtQty(item.stock_on_hand)}
                      {item.unit && <span className="text-xs text-gray-400 ml-1">{item.unit}</span>}
                    </Td>
                    <Td align="right" className="text-gray-700">
                      {fmtQty(item.available_stock)}
                    </Td>
                    <Td align="right" className="text-gray-500">
                      {fmtQty(item.reorder_level)}
                    </Td>
                    <Td>
                      <StockBadge level={level} />
                    </Td>
                    <Td className="text-gray-600">{item.vendor_name ?? "—"}</Td>
                    <Td align="right" className="text-gray-900">
                      {rate ? formatCurrency(rate) : "—"}
                    </Td>
                  </tr>
                );
              })}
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

function fmtQty(v: unknown): string {
  const n = Number(v);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

const stockStyles: Record<StockLevel, string> = {
  in_stock: "bg-emerald-100 text-emerald-800",
  low_stock: "bg-amber-100 text-amber-800",
  out_of_stock: "bg-red-100 text-red-800",
  unknown: "bg-gray-100 text-gray-600",
};
const stockLabels: Record<StockLevel, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
  unknown: "—",
};

function StockBadge({ level }: { level: StockLevel }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        stockStyles[level],
      )}
    >
      {stockLabels[level]}
    </span>
  );
}

function KpiCard({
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
