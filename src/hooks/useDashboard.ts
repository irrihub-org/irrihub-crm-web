"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type {
  DashboardStats,
  LeadsStatus,
  MonthlyRevenue,
  PipelineRow,
  Technician,
} from "@/types/dashboard";

export function useStats() {
  return useQuery<DashboardStats>({
    queryKey: ["dashboard", "stats"],
    queryFn: async () => (await api.get<DashboardStats>("/api/dashboard/stats")).data,
  });
}

export function useLeadsStatus() {
  return useQuery<LeadsStatus>({
    queryKey: ["dashboard", "leads-status"],
    queryFn: async () => (await api.get<LeadsStatus>("/api/dashboard/leads-status")).data,
  });
}

export function useMonthlyRevenue(months = 6) {
  return useQuery<MonthlyRevenue>({
    queryKey: ["dashboard", "monthly-revenue", months],
    queryFn: async () =>
      (await api.get<MonthlyRevenue>("/api/dashboard/monthly-revenue", { params: { months } })).data,
  });
}

export function useTechnicians() {
  return useQuery<{ data: Technician[] }>({
    queryKey: ["dashboard", "available-technicians"],
    queryFn: async () => (await api.get<{ data: Technician[] }>("/api/dashboard/available-technicians")).data,
  });
}

export function usePipeline(limit = 10) {
  return useQuery<{ data: PipelineRow[] }>({
    queryKey: ["dashboard", "sales-pipeline", limit],
    queryFn: async () =>
      (await api.get<{ data: PipelineRow[] }>("/api/dashboard/sales-pipeline", { params: { limit } })).data,
  });
}
