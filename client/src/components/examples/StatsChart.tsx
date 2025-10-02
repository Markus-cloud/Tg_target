import StatsChart from '../StatsChart';

export default function StatsChartExample() {
  const mockData = [
    { date: "Mon", value: 45 },
    { date: "Tue", value: 78 },
    { date: "Wed", value: 65 },
    { date: "Thu", value: 92 },
    { date: "Fri", value: 110 },
    { date: "Sat", value: 88 },
    { date: "Sun", value: 95 }
  ];

  return (
    <div className="p-6">
      <StatsChart title="Broadcasts Performance" data={mockData} />
    </div>
  );
}
