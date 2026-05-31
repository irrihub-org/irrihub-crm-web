"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
  onChange: (page: number) => void;
}

export function Pagination({ currentPage, lastPage, total, perPage, onChange }: PaginationProps) {
  const first = total === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const last = Math.min(currentPage * perPage, total);
  const canPrev = currentPage > 1;
  const canNext = currentPage < lastPage;

  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-[color:var(--color-border)] text-xs text-gray-500">
      <div>
        Showing <span className="font-medium text-gray-700">{first}–{last}</span> of{" "}
        <span className="font-medium text-gray-700">{total}</span>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => onChange(currentPage - 1)}
          className={cn(
            "p-1.5 rounded-md border border-[color:var(--color-border)]",
            canPrev ? "hover:bg-gray-50 text-gray-700" : "text-gray-300 cursor-not-allowed",
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <span className="px-2 text-gray-600">
          Page {currentPage} of {lastPage}
        </span>
        <button
          type="button"
          disabled={!canNext}
          onClick={() => onChange(currentPage + 1)}
          className={cn(
            "p-1.5 rounded-md border border-[color:var(--color-border)]",
            canNext ? "hover:bg-gray-50 text-gray-700" : "text-gray-300 cursor-not-allowed",
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
