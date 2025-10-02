import { useState } from "react";
import BroadcastForm from "@/components/BroadcastForm";
import ActivityFeed from "@/components/ActivityFeed";
import SubscriptionBanner from "@/components/SubscriptionBanner";

export default function Broadcasting() {
  const [broadcasts] = useState([
    {
      id: "1",
      type: "broadcast" as const,
      description: "Broadcast sent to 234 users - Product announcement",
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: "success" as const
    },
    {
      id: "2",
      type: "broadcast" as const,
      description: "Broadcast sent to 18 channels - Newsletter",
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: "success" as const
    },
    {
      id: "3",
      type: "broadcast" as const,
      description: "Broadcast to 150 users - Special offer",
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      status: "success" as const
    }
  ]);

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-broadcast-title">Broadcasting</h1>
        <p className="text-muted-foreground" data-testid="text-broadcast-subtitle">
          Send messages to users or channels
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
