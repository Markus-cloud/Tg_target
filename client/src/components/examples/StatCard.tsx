import StatCard from '../StatCard';
import { Users } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard 
        title="Parsed Channels" 
        value="1,234" 
        icon={Users}
        trend="+12% from last week"
      />
      <StatCard 
        title="Messages Sent" 
        value="5,678" 
        icon={Users}
        trend="+8% from last week"
      />
    </div>
  );
}
