import { useState } from "react";
import GroupParsingForm from "@/components/GroupParsingForm";
import ParsedChannelsList from "@/components/ParsedChannelsList";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import { useTranslate } from "@/i18n";

export default function GroupParsing() {
  const { t } = useTranslate();
  const [parsedGroups] = useState([
    {
      id: "1",
      name: "Чат программистов Москва",
      username: "devs_moscow",
      members: 8500,
      category: "Технологии",
      location: "Москва"
    },
    {
      id: "2",
      name: "Бизнес нетворкинг СПБ",
      username: "business_spb_chat",
      members: 5300,
      category: "Бизнес",
      location: "Санкт-Петербург"
    }
  ]);

  return (
    <div className="p-4 space-y-4">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-2xl font-bold mb-1" data-testid="text-group-parsing-title">{t.groupParsing.title}</h1>
        <p className="text-sm text-muted-foreground" data-testid="text-group-parsing-subtitle">
          {t.groupParsing.subtitle}
        </p>
      </div>

      <GroupParsingForm />

      <div>
        <h2 className="text-lg font-semibold mb-3" data-testid="text-results-title">
          {t.groupParsing.parsedResults} ({parsedGroups.length})
        </h2>
        <ParsedChannelsList channels={parsedGroups} />
      </div>
    </div>
  );
}
