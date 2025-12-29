import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: "up" | "down";
  className?: string;
}

export function StatCard({ title, value, change, icon: Icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("p-6 hover:shadow-elegant transition-shadow", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-foreground">{value}</h3>
          <p className={cn(
            "text-sm mt-2 font-medium",
            trend === "up" ? "text-success" : "text-destructive"
          )}>
            {change}
          </p>
        </div>
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center",
          trend === "up" ? "bg-success/10" : "bg-destructive/10"
        )}>
          <Icon className={cn(
            "h-6 w-6",
            trend === "up" ? "text-success" : "text-destructive"
          )} />
        </div>
      </div>
    </Card>
  );
}
