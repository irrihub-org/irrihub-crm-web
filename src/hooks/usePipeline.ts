"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { PipelineFacets, PipelineFilters, PipelinePage } from "@/types/pipeline";

function buildParams(filters: PipelineFilters, page: number) {
  const params: Record<string, string | number> = { page };
  if (filters.search) params.search = filters.search;
  if (filters.type?.length) params.type = filters.type.join(",");
  if (filters.source?.length) params.source = filters.source.join(",");
  if (filters.stage?.length) params.stage = filters.stage.join(",");
  if (filters.county) params.county = filters.county;
  if (filters.sort) params.sort = filters.sort;
  return params;
}

export function usePipelineList(filters: PipelineFilters, page: number) {
  return useQuery<PipelinePage>({
    queryKey: ["pipeline", "list", filters, page],
    queryFn: async () =>
      (await api.get<PipelinePage>("/api/pipeline", { params: buildParams(filters, page) })).data,
    placeholderData: (prev) => prev,
  });
}

export function usePipelineFacets() {
  return useQuery<PipelineFacets>({
    queryKey: ["pipeline", "facets"],
    queryFn: async () => (await api.get<PipelineFacets>("/api/pipeline/facets")).data,
    staleTime: 60_000,
  });
}
