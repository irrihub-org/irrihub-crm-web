import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-800",
  sent: "bg-blue-100 text-blue-800",
  draft: "bg-gray-100 text-gray-700",
  overdue: "bg-red-100 text-red-800",
  partially_paid: "bg-amber-100 text-amber-800",
  void: "bg-slate-100 text-slate-600",
  open: "bg-blue-100 text-blue-800",
};

export function StatusPill({ status }: { status: string }) {
  const key = status.toLowerCase().replace(/\s+/g, "_");
  const cls = styles[key] ?? "bg-gray-100 text-gray-700";
  const label = status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium", cls)}>
      {label}
    </span>
  );
}
