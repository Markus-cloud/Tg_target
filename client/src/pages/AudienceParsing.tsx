import { useState } from "react";
import AudienceParsingForm from "@/components/AudienceParsingForm";
import ParsedAudienceList from "@/components/ParsedAudienceList";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import { useTranslate } from "@/i18n";

export default function AudienceParsing() {
  const { t } = useTranslate();
  const [parsedAudience] = useState([
    {
      id: "1",
      username: "ivan_petrov",
      firstName: "Иван",
      lastName: "Петров",
      likesCount: 45,
      commentsCount: 12
    },
    {
      id: "2",
      username: "anna_smith",
      firstName: "Анна",
      lastName: "Смит",
      likesCount: 78,
      commentsCount: 23
    },
    {
      id: "3",
      username: "sergey_k",
      firstName: "Сергей",
      lastName: "Кузнецов",
      likesCount: 34,
      commentsCount: 8
    },
    {
      id: "4",
      username: "maria_ivanova",
      firstName: "Мария",
      lastName: "Иванова",
      likesCount: 56,
      commentsCount: 15
    }
  ]);

  return (
    <div className="p-4 space-y-4">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-2xl font-bold mb-1" data-testid="text-audience-title">{t.audienceParsing.title}</h1>
        <p className="text-sm text-muted-foreground" data-testid="text-audience-subtitle">
          {t.audienceParsing.subtitle}
        </p>
      </div>

      <AudienceParsingForm />

      <div>
        <h2 className="text-lg font-semibold mb-3" data-testid="text-audience-results-title">
          {t.audienceParsing.parsedAudience} ({parsedAudience.length})
        </h2>
        <ParsedAudienceList audience={parsedAudience} />
      </div>
    </div>
  );
}
