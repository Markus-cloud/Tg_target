import ActivityFeed from '../ActivityFeed';

export default function ActivityFeedExample() {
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

  return (
    <div className="p-6 max-w-2xl">
      <ActivityFeed activities={mockActivities} />
    </div>
  );
}
