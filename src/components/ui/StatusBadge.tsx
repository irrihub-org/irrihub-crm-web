import { cn } from "@/lib/utils";
import type { LifecycleStage, TechnicianStatus } from "@/types/dashboard";

const stageStyles: Record<string, string> = {
  hot: "bg-green-100 text-green-800",
  warm: "bg-amber-100 text-amber-800",
  cold: "bg-gray-100 text-gray-700",
  engineering: "bg-blue-100 text-blue-800",
  procurement: "bg-purple-100 text-purple-800",
  installation: "bg-indigo-100 text-indigo-800",
  pending: "bg-slate-100 text-slate-700",
  active: "bg-emerald-100 text-emerald-800",
};

export function StageBadge({ stage }: { stage: LifecycleStage | null }) {
  if (!stage) return <span className="text-gray-400 text-xs">—</span>;
  const cls = stageStyles[stage] ?? "bg-gray-100 text-gray-700";
  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium", cls)}>
      {stage.charAt(0).toUpperCase() + stage.slice(1)}
    </span>
  );
}

const technicianDot: Record<TechnicianStatus, string> = {
  in_office: "bg-status-in-office",
  assigned: "bg-status-assigned",
  on_leave: "bg-status-on-leave",
};

const technicianLabel: Record<TechnicianStatus, string> = {
  in_office: "In Office",
  assigned: "Assigned",
  on_leave: "On leave",
};

export function TechnicianStatusPill({ status }: { status: TechnicianStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
      <span className={cn("w-1.5 h-1.5 rounded-full", technicianDot[status])} />
      {technicianLabel[status]}
    </span>
  );
}
