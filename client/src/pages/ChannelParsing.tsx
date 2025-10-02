import { useState } from "react";
import ChannelParsingForm from "@/components/ChannelParsingForm";
import ParsedChannelsList from "@/components/ParsedChannelsList";
import SubscriptionBanner from "@/components/SubscriptionBanner";

export default function ChannelParsing() {
  const [parsedChannels] = useState([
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
  ]);

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-parsing-title">Channel Parsing</h1>
        <p className="text-muted-foreground" data-testid="text-parsing-subtitle">
          Parse Telegram channels and chats by filters
        </p>
      </div>

      <ChannelParsingForm />

      <div>
        <h2 className="text-xl font-semibold mb-4" data-testid="text-results-title">
          Parsed Results ({parsedChannels.length})
        </h2>
        <ParsedChannelsList channels={parsedChannels} />
      </div>
    </div>
  );
}
