import { useState } from "react";
import ChannelParsingForm from "@/components/ChannelParsingForm";
import ParsedChannelsList from "@/components/ParsedChannelsList";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import { useTranslate } from "@/i18n";

export default function ChannelParsing() {
  const { t } = useTranslate();
  const [parsedChannels] = useState([
    {
      id: "1",
      name: "Технологии Москва",
      username: "techmoscow",
      members: 12500,
      category: "Технологии",
      location: "Москва"
    },
    {
      id: "2",
      name: "Бизнес СПБ",
      username: "businessspb",
      members: 8300,
      category: "Бизнес",
      location: "Санкт-Петербург"
    },
    {
      id: "3",
      name: "Новости стартапов",
      username: "startupnews_ru",
      members: 25000,
      category: "Бизнес",
      location: "Москва"
    }
  ]);

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-parsing-title">{t.channelParsing.title}</h1>
        <p className="text-muted-foreground" data-testid="text-parsing-subtitle">
          {t.channelParsing.subtitle}
        </p>
      </div>

      <ChannelParsingForm />

      <div>
        <h2 className="text-xl font-semibold mb-4" data-testid="text-results-title">
          {t.channelParsing.parsedResults} ({parsedChannels.length})
        </h2>
        <ParsedChannelsList channels={parsedChannels} />
      </div>
    </div>
  );
}
