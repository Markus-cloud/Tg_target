import SubscriptionBanner from '../SubscriptionBanner';

export default function SubscriptionBannerExample() {
  return (
    <div className="p-6 max-w-4xl space-y-4">
      <SubscriptionBanner isSubscribed={false} />
      <SubscriptionBanner isSubscribed={true} />
    </div>
  );
}
