"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type {
  CustomerPaymentsResponse,
  InventoryItemsResponse,
  PurchaseOrdersResponse,
  SalesOrdersResponse,
} from "@/types/procurement";

export function useInventoryItems() {
  return useQuery<InventoryItemsResponse>({
    queryKey: ["procurement", "items"],
    queryFn: async () =>
      (await api.get<InventoryItemsResponse>("/api/procurement/items")).data,
    staleTime: 5 * 60_000,
    retry: 0,
  });
}

export function useSalesOrders() {
  return useQuery<SalesOrdersResponse>({
    queryKey: ["procurement", "salesorders"],
    queryFn: async () =>
      (await api.get<SalesOrdersResponse>("/api/procurement/sales-orders")).data,
    staleTime: 5 * 60_000,
    retry: 0,
  });
}

export function usePurchaseOrders() {
  return useQuery<PurchaseOrdersResponse>({
    queryKey: ["procurement", "purchaseorders"],
    queryFn: async () =>
      (await api.get<PurchaseOrdersResponse>("/api/procurement/purchase-orders")).data,
    staleTime: 5 * 60_000,
    retry: 0,
  });
}

export function useCustomerPayments() {
  return useQuery<CustomerPaymentsResponse>({
    queryKey: ["procurement", "customerpayments"],
    queryFn: async () =>
      (await api.get<CustomerPaymentsResponse>("/api/procurement/customer-payments")).data,
    staleTime: 5 * 60_000,
    retry: 0,
  });
}
