"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type {
  BillRow,
  FinanceStats,
  InvoiceRow,
  Paginated,
  PaymentRow,
} from "@/types/dashboard";

export function useFinanceStats() {
  return useQuery<FinanceStats>({
    queryKey: ["finance", "stats"],
    queryFn: async () => (await api.get<FinanceStats>("/api/finance/stats")).data,
  });
}

export function useInvoices(page = 1) {
  return useQuery<Paginated<InvoiceRow>>({
    queryKey: ["finance", "invoices", page],
    queryFn: async () =>
      (await api.get<Paginated<InvoiceRow>>("/api/finance/invoices", { params: { page } })).data,
  });
}

export function useBills(page = 1) {
  return useQuery<Paginated<BillRow>>({
    queryKey: ["finance", "bills", page],
    queryFn: async () =>
      (await api.get<Paginated<BillRow>>("/api/finance/bills", { params: { page } })).data,
  });
}

export function usePayments(page = 1) {
  return useQuery<Paginated<PaymentRow>>({
    queryKey: ["finance", "payments", page],
    queryFn: async () =>
      (await api.get<Paginated<PaymentRow>>("/api/finance/payments", { params: { page } })).data,
  });
}
