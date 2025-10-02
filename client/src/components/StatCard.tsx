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
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1" data-testid={`text-stat-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {title}
          </p>
          <h3 className="text-3xl font-bold mb-2" data-testid={`text-stat-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {value}
          </h3>
          {trend && (
            <p className="text-xs text-muted-foreground" data-testid={`text-stat-trend-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {trend}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-primary/10 ${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
