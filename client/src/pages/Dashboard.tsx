import { Hash, Send, Users, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import ActivityFeed from "@/components/ActivityFeed";
import StatsChart from "@/components/StatsChart";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import { useTranslate } from "@/i18n";

export default function Dashboard() {
  const { t } = useTranslate();
  
  const mockActivities = [
    {
      id: "1",
      type: "parsing" as const,
      description: "Спарсено 45 каналов в Москве с фильтром Технологии",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: "success" as const
    },
    {
      id: "2",
      type: "broadcast" as const,
      description: "Рассылка отправлена 234 пользователям",
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: "success" as const
    },
    {
      id: "3",
      type: "parsing" as const,
      description: "Парсинг активной аудитории из 5 каналов",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: "pending" as const
    }
  ];

  const chartData = [
    { date: "Пн", value: 45 },
    { date: "Вт", value: 78 },
    { date: "Ср", value: 65 },
    { date: "Чт", value: 92 },
    { date: "Пт", value: 110 },
    { date: "Сб", value: 88 },
    { date: "Вс", value: 95 }
  ];

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-dashboard-title">{t.dashboard.title}</h1>
        <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
          {t.dashboard.subtitle}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Спарсено каналов" 
          value="1,234" 
          icon={Hash}
          trend="+12% за прошлую неделю"
        />
        <StatCard 
          title="Отправлено сообщений" 
          value="5,678" 
          icon={Send}
          trend="+8% за прошлую неделю"
        />
        <StatCard 
          title="Активных пользователей" 
          value="892" 
          icon={Users}
          trend="+23% за прошлую неделю"
        />
        <StatCard 
          title="Процент успеха" 
          value="94.2%" 
          icon={TrendingUp}
          trend="+2.1% за прошлую неделю"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StatsChart title="Производительность рассылок (Последние 7 дней)" data={chartData} />
        </div>
        <div>
          <ActivityFeed activities={mockActivities} />
        </div>
      </div>
    </div>
  );
}
