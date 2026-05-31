import { TrendingUp } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Sparkline } from "./Sparkline";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  deltaPct: number;
  spark: number[];
  icon: React.ReactNode;
  sparkColor?: string;
}

export function StatCard({ label, value, deltaPct, spark, icon, sparkColor }: StatCardProps) {
  const positive = deltaPct >= 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {icon}
          {label}
        </CardTitle>
      </CardHeader>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-3xl font-semibold text-gray-900">{value}</div>
          <div
            className={cn(
              "mt-1 flex items-center gap-1 text-xs font-medium",
              positive ? "text-brand-600" : "text-red-600",
            )}
          >
            <TrendingUp className="w-3 h-3" />
            {positive ? "+" : ""}
            {deltaPct.toFixed(0)}% this month
          </div>
        </div>
        <Sparkline data={spark} color={sparkColor} />
      </div>
    </Card>
  );
}
