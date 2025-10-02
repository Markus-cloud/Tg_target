import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";
import { useTranslate } from "@/i18n";

interface ActivityItem {
  id: string;
  type: "parsing" | "broadcast" | "export";
  description: string;
  timestamp: Date;
  status: "success" | "pending" | "failed";
}

interface ActivityFeedProps {
  activities?: ActivityItem[];
}

export default function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  const { t } = useTranslate();
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "success": return "bg-chart-2/10 text-chart-2 border-chart-2/20";
      case "pending": return "bg-chart-3/10 text-chart-3 border-chart-3/20";
      case "failed": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "";
    }
  };
  
  const getStatusText = (status: string) => {
    switch (status) {
      case "success": return "успешно";
      case "pending": return "в процессе";
      case "failed": return "ошибка";
      default: return status;
    }
  };

  if (activities.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4" data-testid="text-activity-title">{t.activity.title}</h3>
        <div className="text-center text-muted-foreground py-8">
          <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p data-testid="text-empty-activity">{t.activity.noActivity}</p>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 px-1" data-testid="text-activity-feed-title">{t.activity.title}</h3>
      <div className="grid grid-cols-2 gap-3">
        {activities.map((activity) => (
          <Card key={activity.id} className="p-4 aspect-square flex flex-col" data-testid={`activity-${activity.id}`}>
            <Badge 
              variant="outline" 
              className={`${getStatusColor(activity.status)} w-fit mb-2`}
              data-testid={`badge-status-${activity.id}`}
            >
              {getStatusText(activity.status)}
            </Badge>
            <div className="flex-1 flex flex-col justify-between min-h-0">
              <p className="text-sm line-clamp-3 mb-2" data-testid={`text-activity-desc-${activity.id}`}>
                {activity.description}
              </p>
              <p className="text-xs text-muted-foreground mt-auto" data-testid={`text-activity-time-${activity.id}`}>
                {formatDistanceToNow(activity.timestamp, { addSuffix: true, locale: ru })}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
