import { useState } from "react";
import AudienceParsingForm from "@/components/AudienceParsingForm";
import ParsedAudienceList from "@/components/ParsedAudienceList";
import SubscriptionBanner from "@/components/SubscriptionBanner";

export default function AudienceParsing() {
  const [parsedAudience] = useState([
    {
      id: "1",
      username: "ivan_petrov",
      firstName: "Ivan",
      lastName: "Petrov",
      likesCount: 45,
      commentsCount: 12
    },
    {
      id: "2",
      username: "anna_smith",
      firstName: "Anna",
      lastName: "Smith",
      likesCount: 78,
      commentsCount: 23
    },
    {
      id: "3",
      username: "sergey_k",
      firstName: "Sergey",
      lastName: "Kuznetsov",
      likesCount: 34,
      commentsCount: 8
    },
    {
      id: "4",
      username: "maria_ivanova",
      firstName: "Maria",
      lastName: "Ivanova",
      likesCount: 56,
      commentsCount: 15
    }
  ]);

  return (
    <div className="p-6 space-y-6">
      <SubscriptionBanner isSubscribed={false} />
      
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-audience-title">Audience Parsing</h1>
        <p className="text-muted-foreground" data-testid="text-audience-subtitle">
          Parse active audience from channels based on engagement
        </p>
      </div>

      <AudienceParsingForm />

      <div>
        <h2 className="text-xl font-semibold mb-4" data-testid="text-audience-results-title">
          Parsed Audience ({parsedAudience.length})
        </h2>
        <ParsedAudienceList audience={parsedAudience} />
      </div>
    </div>
  );
}
