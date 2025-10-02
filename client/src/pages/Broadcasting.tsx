import { useState } from "react";
import BroadcastForm from "@/components/BroadcastForm";
import ActivityFeed from "@/components/ActivityFeed";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import { useTranslate } from "@/i18n";

export default function Broadcasting() {
  const { t } = useTranslate();
  const [broadcasts] = useState([
    {
      id: "1",
      type: "broadcast" as const,
      description: "Рассылка отправлена 234 пользователям - Анонс продукта",
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: "success" as const
    },
    {
      id: "2",
      type: "broadcast" as const,
      description: "Рассылка отправлена в 18 каналов - Рассылка новостей",
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: "success" as const
    },
    {
      id: "3",
      type: "broadcast" as const,
      description: "Рассылка 150 пользователям - Специальное предложение",
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      status: "success" as const
    }
  ]);

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-broadcast-title">{t.broadcasting.title}</h1>
        <p className="text-muted-foreground" data-testid="text-broadcast-subtitle">
          {t.broadcasting.subtitle}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BroadcastForm />
        </div>
        <div>
          <ActivityFeed activities={broadcasts} />
        </div>
      </div>
    </div>
  );
}
