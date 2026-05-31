export interface ZohoInventoryItem {
  item_id: string;
  name: string;
  sku?: string | null;
  status?: string;
  rate?: number;
  purchase_rate?: number;
  unit?: string | null;
  stock_on_hand?: number;
  available_stock?: number;
  actual_available_stock?: number;
  reorder_level?: number;
  category_name?: string | null;
  brand?: string | null;
  vendor_name?: string | null;
  vendor_id?: string | null;
  description?: string | null;
  image_document_id?: string | null;
  created_time?: string;
  last_modified_time?: string;
  // Permissive for custom fields & anything not modelled
  [key: string]: unknown;
}

export interface InventoryItemsResponse {
  endpoint: string;
  count: number;
  data: ZohoInventoryItem[];
}

export type StockLevel = "in_stock" | "low_stock" | "out_of_stock" | "unknown";

export interface ProcurementStats {
  totalItems: number;
  stockValue: number;
  lowStock: number;
  outOfStock: number;
}

export interface ZohoSalesOrder {
  salesorder_id: string;
  salesorder_number: string;
  reference_number?: string | null;
  customer_id?: string;
  customer_name?: string;
  date?: string;
  shipment_date?: string | null;
  status?: string;
  invoiced_status?: string;
  shipped_status?: string;
  packing_status?: string;
  total?: number;
  currency_code?: string;
  [key: string]: unknown;
}

export interface ZohoPurchaseOrder {
  purchaseorder_id: string;
  purchaseorder_number: string;
  reference_number?: string | null;
  vendor_id?: string;
  vendor_name?: string;
  date?: string;
  delivery_date?: string | null;
  status?: string;
  total?: number;
  currency_code?: string;
  [key: string]: unknown;
}

export interface SalesOrdersResponse {
  endpoint: string;
  count: number;
  data: ZohoSalesOrder[];
}

export interface PurchaseOrdersResponse {
  endpoint: string;
  count: number;
  data: ZohoPurchaseOrder[];
}

export interface ZohoCustomerPayment {
  payment_id: string;
  payment_number?: string;
  customer_id?: string;
  customer_name?: string;
  payment_mode?: string;
  date?: string;
  reference_number?: string | null;
  amount?: number;
  unused_amount?: number;
  invoice_numbers?: string | null;
  currency_code?: string;
  [key: string]: unknown;
}

export interface CustomerPaymentsResponse {
  endpoint: string;
  count: number;
  data: ZohoCustomerPayment[];
}
