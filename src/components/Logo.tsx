import { cn } from "@/lib/utils";

export function Logo({ className, hideText = false }: { className?: string; hideText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" aria-hidden>
          <path
            d="M12 2C8 6 6 9 6 13a6 6 0 0 0 12 0c0-4-2-7-6-11Z"
            fill="currentColor"
          />
        </svg>
      </div>
      {!hideText && (
        <div className="leading-tight">
          <div className="text-[13px] font-semibold text-gray-900">Unified Farmer</div>
          <div className="text-[12px] font-medium text-brand-600">Lifecycle Platform</div>
        </div>
      )}
    </div>
  );
}
