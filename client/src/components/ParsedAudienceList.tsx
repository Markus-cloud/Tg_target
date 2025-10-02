import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThumbsUp, MessageCircle, Users } from "lucide-react";
import { useTranslate } from "@/i18n";

interface AudienceMember {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  likesCount: number;
  commentsCount: number;
}

interface ParsedAudienceListProps {
  audience?: AudienceMember[];
}

export default function ParsedAudienceList({ audience = [] }: ParsedAudienceListProps) {
  const { t } = useTranslate();
  
  if (audience.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p data-testid="text-empty-audience">{t.audienceParsing.noAudience}</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {audience.map((member) => (
        <Card key={member.id} className="p-4" data-testid={`card-audience-${member.id}`}>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarFallback className="bg-primary/10 text-primary">
                {member.firstName[0]}{member.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate" data-testid={`text-audience-name-${member.id}`}>
                {member.firstName} {member.lastName}
              </h4>
              <p className="text-sm text-muted-foreground truncate" data-testid={`text-audience-username-${member.id}`}>
                @{member.username}
              </p>
            </div>
            <div className="flex gap-3">
              <Badge variant="secondary" className="flex items-center gap-1" data-testid={`badge-likes-${member.id}`}>
                <ThumbsUp className="w-3 h-3" />
                {member.likesCount}
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1" data-testid={`badge-comments-${member.id}`}>
                <MessageCircle className="w-3 h-3" />
                {member.commentsCount}
              </Badge>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
