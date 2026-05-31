import { Construction } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function PlaceholderPage({ title, description }: { title: string; description?: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      </div>
      <Card className="flex flex-col items-center justify-center py-20 text-center">
        <Construction className="w-10 h-10 text-gray-300 mb-3" />
        <div className="text-sm font-medium text-gray-700">Coming soon</div>
        <p className="mt-1 text-xs text-gray-500 max-w-sm">
          This screen is part of the IrriHub roadmap. The route is reserved and will be filled in as the
          underlying data model lands.
        </p>
      </Card>
    </div>
  );
}
