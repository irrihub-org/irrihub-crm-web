"use client";

import { useState } from "react";
import { LineChart, Search, X } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { StageBadge } from "@/components/ui/StatusBadge";
import { Pagination } from "@/components/finance/Pagination";
import { Avatar } from "@/components/ui/Avatar";
import { usePipelineList, usePipelineFacets } from "@/hooks/usePipeline";
import { cn, initials } from "@/lib/utils";
import type { LeadSource } from "@/types/dashboard";
import type { PipelineFilters } from "@/types/pipeline";

const sourceLabel: Record<LeadSource, string> = {
  shopify: "Shopify",
  webflow: "Webflow",
  ussd: "USSD",
  zoho: "Zoho",
  manual: "Manual",
};

const sourceColor: Record<LeadSource, string> = {
  shopify: "text-emerald-700 bg-emerald-50",
  webflow: "text-blue-700 bg-blue-50",
  ussd: "text-purple-700 bg-purple-50",
  zoho: "text-amber-700 bg-amber-50",
  manual: "text-gray-700 bg-gray-100",
};

const stageOrder = ["cold", "warm", "hot", "engineering", "procurement", "installation", "active"];

export default function PipelinePage() {
  const [filters, setFilters] = useState<PipelineFilters>({});
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");

  const { data, isLoading } = usePipelineList(filters, page);
  const { data: facets } = usePipelineFacets();

  const applySearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((f) => ({ ...f, search: searchInput || undefined }));
    setPage(1);
  };

  const toggleFilter = (key: "type" | "source" | "stage", value: string) => {
    setFilters((f) => {
      const current = new Set(f[key] ?? []);
      if (current.has(value)) current.delete(value);
      else current.add(value);
      return { ...f, [key]: current.size > 0 ? Array.from(current) : undefined };
    });
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchInput("");
    setPage(1);
  };

  const activeFilterCount =
    (filters.type?.length ?? 0) +
    (filters.source?.length ?? 0) +
    (filters.stage?.length ?? 0) +
    (filters.search ? 1 : 0);

  const rows = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales & Marketing Pipeline</h1>
          <p className="mt-1 text-sm text-gray-500">
            All leads and customers unified across USSD, Webflow, Shopify, and Zoho.
          </p>
        </div>
        {data && (
          <div className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{data.total.toLocaleString()}</span> total
          </div>
        )}
      </div>

      <Card>
        <form onSubmit={applySearch} className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, phone, or email…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-gray-50 border border-gray-200 text-sm placeholder:text-gray-400 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-900"
            >
              <X className="w-3.5 h-3.5" />
              Clear ({activeFilterCount})
            </button>
          )}
        </form>

        <div className="space-y-3">
          {facets?.sources && Object.keys(facets.sources).length > 0 && (
            <FacetRow label="Source">
              {Object.entries(facets.sources).map(([src, count]) => (
                <FilterPill
                  key={src}
                  label={`${sourceLabel[src as LeadSource] ?? src} (${count})`}
                  active={(filters.source ?? []).includes(src)}
                  onClick={() => toggleFilter("source", src)}
                />
              ))}
            </FacetRow>
          )}

          {facets?.stages && Object.keys(facets.stages).length > 0 && (
            <FacetRow label="Stage">
              {stageOrder
                .filter((s) => facets.stages[s])
                .map((stage) => (
                  <FilterPill
                    key={stage}
                    label={`${stage.charAt(0).toUpperCase() + stage.slice(1)} (${facets.stages[stage]})`}
                    active={(filters.stage ?? []).includes(stage)}
                    onClick={() => toggleFilter("stage", stage)}
                  />
                ))}
            </FacetRow>
          )}

          {facets?.types && Object.keys(facets.types).length > 1 && (
            <FacetRow label="Type">
              {Object.entries(facets.types).map(([type, count]) => (
                <FilterPill
                  key={type}
                  label={`${labelize(type)} (${count})`}
                  active={(filters.type ?? []).includes(type)}
                  onClick={() => toggleFilter("type", type)}
                />
              ))}
            </FacetRow>
          )}
        </div>
      </Card>

      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5">
          <CardTitle>
            <LineChart className="w-4 h-4 text-brand-600" />
            Parties
          </CardTitle>
          {data && (
            <div className="text-xs text-gray-500">
              Page {data.current_page} of {data.last_page}
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <Th>Farmer</Th>
                <Th>Phone</Th>
                <Th>County</Th>
                <Th>Stage</Th>
                <Th>Source</Th>
                <Th>Assignee</Th>
                <Th>Days in Stage</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--color-border)]">
              {isLoading && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-400 text-xs">
                    Loading…
                  </td>
                </tr>
              )}
              {!isLoading && rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 text-xs">
                    No parties match your filters.
                  </td>
                </tr>
              )}
              {rows.map((p) => (
                <tr key={p.numeric_id} className="hover:bg-gray-50">
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={initials(p.name)} size="sm" />
                      <div>
                        <div className="font-medium text-gray-900">{p.name}</div>
                        <div className="text-xs text-gray-500">{p.id}</div>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-gray-600">{p.phone}</Td>
                  <Td className="text-gray-600">{p.county ?? "—"}</Td>
                  <Td>
                    <StageBadge stage={p.stage} />
                  </Td>
                  <Td>
                    <span
                      className={cn(
                        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                        sourceColor[p.source] ?? "bg-gray-100 text-gray-700",
                      )}
                    >
                      {sourceLabel[p.source] ?? p.source}
                    </span>
                  </Td>
                  <Td className="text-gray-600">{p.assignee ?? "—"}</Td>
                  <Td className="text-gray-500 text-xs">
                    {p.days_in_stage != null ? `${p.days_in_stage}d` : "—"}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data && data.last_page > 1 && (
          <Pagination
            currentPage={data.current_page}
            lastPage={data.last_page}
            total={data.total}
            perPage={data.per_page}
            onChange={setPage}
          />
        )}
      </Card>
    </div>
  );
}

function FacetRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide shrink-0 mt-1.5 w-14">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
        active
          ? "border-brand-500 bg-brand-50 text-brand-700"
          : "border-[color:var(--color-border)] text-gray-600 hover:bg-gray-50",
      )}
    >
      {label}
    </button>
  );
}

function labelize(s: string): string {
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left px-5 py-3 font-medium">{children}</th>;
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-4 ${className ?? ""}`}>{children}</td>;
}
