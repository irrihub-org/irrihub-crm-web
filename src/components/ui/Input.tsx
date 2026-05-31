import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, icon, rightSlot, ...props },
  ref,
) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute inset-y-0 left-3 flex items-center text-[color:var(--color-muted)] pointer-events-none">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        className={cn(
          "w-full h-11 rounded-lg border border-[color:var(--color-border)] bg-white",
          "text-sm text-[color:var(--color-ink)] placeholder:text-gray-400",
          "focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
          icon ? "pl-10" : "pl-3",
          rightSlot ? "pr-10" : "pr-3",
          className,
        )}
        {...props}
      />
      {rightSlot && (
        <div className="absolute inset-y-0 right-3 flex items-center text-[color:var(--color-muted)]">
          {rightSlot}
        </div>
      )}
    </div>
  );
});
