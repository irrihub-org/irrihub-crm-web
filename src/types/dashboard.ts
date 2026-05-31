export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface StatBlock {
  value: number;
  delta_pct: number;
  spark: number[];
  note?: string;
}

export interface DashboardStats {
  total_farmers: StatBlock;
  active_iot_devices: StatBlock;
  field_technicians: StatBlock;
}

export interface LeadsBreakdownRow {
  label: string;
  key: "cold" | "warm" | "hot" | "other";
  count: number;
  pct: number;
}

export interface LeadsStatus {
  total: number;
  breakdown: LeadsBreakdownRow[];
}

export interface MonthlyRevenuePoint {
  month: string;
  ym: string;
  amount: number;
}

export interface MonthlyRevenue {
  currency: string;
  total: number;
  delta_pct: number;
  series: MonthlyRevenuePoint[];
}

export type TechnicianStatus = "in_office" | "assigned" | "on_leave";

export interface Technician {
  id: number;
  name: string;
  initials: string;
  agent_code: string;
  status: TechnicianStatus;
}

export type LifecycleStage =
  | "cold"
  | "warm"
  | "hot"
  | "engineering"
  | "procurement"
  | "installation"
  | "pending"
  | "active";

export type LeadSource = "ussd" | "webflow" | "shopify" | "zoho" | "manual";

export interface PipelineRow {
  id: string;
  name: string;
  phone: string;
  stage: LifecycleStage | null;
  source: LeadSource;
  assignee: string | null;
  days_in_stage: number | null;
  last_activity_label: string | null;
}

export interface FinanceStats {
  invoices: { count: number; total: number; outstanding: number; paid: number };
  bills: { count: number; total: number; outstanding: number };
  payments: { count: number; total: number };
}

export interface InvoiceRow {
  id: number;
  invoice_number: string | null;
  customer_name: string;
  status: string;
  currency_code: string;
  total: number;
  balance: number;
  invoice_date: string;
  due_date: string | null;
}

export interface BillRow {
  id: number;
  bill_number: string | null;
  vendor_id: string;
  status: string;
  currency_code: string;
  total: number;
  balance: number;
  bill_date: string;
  due_date: string | null;
}

export interface PaymentRow {
  id: number;
  bill_id: number;
  zoho_payment_id: string;
  payment_mode: string | null;
  payment_number: string | null;
  payment_date: string;
  amount: number;
  bill?: { id: number; bill_number: string | null; vendor_id: string } | null;
}

export interface Paginated<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}
