import { Hash, Send, Users, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import ActivityFeed from "@/components/ActivityFeed";
import StatsChart from "@/components/StatsChart";
import SubscriptionBanner from "@/components/SubscriptionBanner";

export default function Dashboard() {
  const mockActivities = [
    {
      id: "1",
      type: "parsing" as const,
      description: "Parsed 45 channels in Moscow with Technology filter",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: "success" as const
    },
    {
      id: "2",
      type: "broadcast" as const,
      description: "Broadcast sent to 234 users",
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: "success" as const
    },
    {
      id: "3",
      type: "parsing" as const,
      description: "Parsing active audience from 5 channels",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: "pending" as const
    }
  ];

  const chartData = [
    { date: "Mon", value: 45 },
    { date: "Tue", value: 78 },
    { date: "Wed", value: 65 },
    { date: "Thu", value: 92 },
    { date: "Fri", value: 110 },
    { date: "Sat", value: 88 },
    { date: "Sun", value: 95 }
  ];

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
          Overview of your parsing and broadcasting activities
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Parsed Channels" 
          value="1,234" 
          icon={Hash}
          trend="+12% from last week"
        />
        <StatCard 
          title="Messages Sent" 
          value="5,678" 
          icon={Send}
          trend="+8% from last week"
        />
        <StatCard 
          title="Active Users" 
          value="892" 
          icon={Users}
          trend="+23% from last week"
        />
        <StatCard 
          title="Success Rate" 
          value="94.2%" 
          icon={TrendingUp}
          trend="+2.1% from last week"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StatsChart title="Broadcasts Performance (Last 7 Days)" data={chartData} />
        </div>
        <div>
          <ActivityFeed activities={mockActivities} />
        </div>
      </div>
    </div>
  );
}
