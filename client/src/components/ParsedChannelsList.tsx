import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Users, Hash } from "lucide-react";
import { useTranslate } from "@/i18n";

interface Channel {
  id: string;
  name: string;
  username: string;
  members: number;
  category: string;
  location: string;
}

interface ParsedChannelsListProps {
  channels?: Channel[];
}

export default function ParsedChannelsList({ channels = [] }: ParsedChannelsListProps) {
  const { t } = useTranslate();
  
  const handleExportChannel = (channelId: string) => {
    console.log("Exporting channel:", channelId);
  };

  if (channels.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center text-muted-foreground">
          <Hash className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p data-testid="text-empty-state">{t.channelParsing.noChannels}</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {channels.map((channel) => (
        <Card key={channel.id} className="p-4" data-testid={`card-channel-${channel.id}`}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold truncate" data-testid={`text-channel-name-${channel.id}`}>
                  {channel.name}
                </h4>
                <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${channel.id}`}>
                  {channel.category}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1" data-testid={`text-username-${channel.id}`}>
                  <Hash className="w-3 h-3" />
                  {channel.username}
                </span>
                <span className="flex items-center gap-1" data-testid={`text-members-${channel.id}`}>
                  <Users className="w-3 h-3" />
                  {channel.members.toLocaleString()}
                </span>
                <span data-testid={`text-location-${channel.id}`}>{channel.location}</span>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleExportChannel(channel.id)}
              data-testid={`button-export-${channel.id}`}
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
