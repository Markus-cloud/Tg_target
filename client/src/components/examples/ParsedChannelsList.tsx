import ParsedChannelsList from '../ParsedChannelsList';

export default function ParsedChannelsListExample() {
  const mockChannels = [
    {
      id: "1",
      name: "Tech Moscow",
      username: "techmoscow",
      members: 12500,
      category: "Technology",
      location: "Moscow"
    },
    {
      id: "2",
      name: "Business SPB",
      username: "businessspb",
      members: 8300,
      category: "Business",
      location: "Saint Petersburg"
    },
    {
      id: "3",
      name: "Startup News",
      username: "startupnews_ru",
      members: 25000,
      category: "Business",
      location: "Moscow"
    }
  ];

  return (
    <div className="p-6 max-w-4xl">
      <ParsedChannelsList channels={mockChannels} />
    </div>
  );
}
