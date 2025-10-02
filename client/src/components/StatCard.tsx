import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  iconColor?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, iconColor = "text-primary" }: StatCardProps) {
  return (
    <Card className="p-4 aspect-square flex flex-col">
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2 rounded-lg bg-primary/10 ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-end">
        <p className="text-xs text-muted-foreground mb-1 line-clamp-2" data-testid={`text-stat-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </p>
        <h3 className="text-2xl font-bold mb-1" data-testid={`text-stat-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </h3>
        {trend && (
          <p className="text-[10px] text-muted-foreground line-clamp-1" data-testid={`text-stat-trend-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {trend}
          </p>
        )}
      </div>
    </Card>
  );
}
