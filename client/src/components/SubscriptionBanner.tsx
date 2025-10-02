import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { useTranslate } from "@/i18n";

interface SubscriptionBannerProps {
  isSubscribed: boolean;
  channelUrl?: string;
  onSubscribe?: () => void;
}

export default function SubscriptionBanner({ 
  isSubscribed, 
  channelUrl = "https://t.me/tgparser_official", 
  onSubscribe 
}: SubscriptionBannerProps) {
  const { t } = useTranslate();
  
  if (isSubscribed) {
    return (
      <Alert className="bg-chart-2/10 border-chart-2/20 mb-6">
        <CheckCircle2 className="h-4 w-4 text-chart-2" />
        <AlertDescription className="text-chart-2" data-testid="text-subscribed">
          {t.subscription.subscribed}
        </AlertDescription>
      </Alert>
    );
  }

  const handleSubscribe = () => {
    if (onSubscribe) {
      onSubscribe();
    } else {
      window.open(channelUrl, '_blank');
      console.log("Opening subscription channel");
    }
  };

  return (
    <Alert className="bg-primary/10 border-primary/20 mb-6">
      <AlertDescription className="flex items-center justify-between gap-4 flex-wrap">
        <span className="text-foreground" data-testid="text-subscribe-message">
          {t.subscription.notSubscribed}
        </span>
        <Button 
          size="sm" 
          onClick={handleSubscribe}
          data-testid="button-subscribe"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          {t.subscription.subscribeButton}
        </Button>
      </AlertDescription>
    </Alert>
  );
}
