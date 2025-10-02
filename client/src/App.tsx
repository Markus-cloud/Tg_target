import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { initTelegramWebApp, getTelegramUser } from "@/lib/telegram";
import { Hash, Send, Users, LayoutDashboard, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Dashboard from "@/pages/Dashboard";
import ChannelParsing from "@/pages/ChannelParsing";
import GroupParsing from "@/pages/GroupParsing";
import Broadcasting from "@/pages/Broadcasting";
import AudienceParsing from "@/pages/AudienceParsing";
import { useTranslate } from "@/i18n";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/channels" component={ChannelParsing} />
      <Route path="/groups" component={GroupParsing} />
      <Route path="/broadcast" component={Broadcasting} />
      <Route path="/audience" component={AudienceParsing} />
      <Route component={Dashboard} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const [user, setUser] = useState<any>(null);
  const { t } = useTranslate();

  useEffect(() => {
    const tg = initTelegramWebApp();
    if (tg) {
      const tgUser = getTelegramUser();
      setUser(tgUser);
    }
  }, []);

  const navItems = [
    { path: "/", label: t.nav.dashboard, icon: LayoutDashboard },
    { path: "/channels", label: t.nav.channelParsing, icon: Hash },
    { path: "/groups", label: t.nav.groupParsing, icon: MessageCircle },
    { path: "/broadcast", label: t.nav.broadcasting, icon: Send },
  ];

  const NavLink = ({ path, label, icon: Icon }: any) => {
    const isActive = location === path;
    
    return (
      <Link 
        href={path}
        className="flex flex-col items-center justify-center gap-1.5 flex-1 min-w-0 py-2"
        data-testid={`link-${label.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <Icon className={`w-6 h-6 flex-shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
        <span className={`text-[10px] leading-tight text-center ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background flex flex-col">
          <header className="sticky top-0 z-50 border-b border-border bg-background">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Send className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-lg font-semibold" data-testid="text-app-title">{t.app.title}</h1>
              </div>

              <div className="flex items-center gap-3">
                {user && (
                  <Badge variant="secondary" className="text-xs" data-testid="badge-user">
                    {user.first_name}
                  </Badge>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 pb-16">
            <Router />
          </main>

          <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background safe-area-bottom">
            <div className="flex items-stretch h-16 max-w-screen-lg mx-auto">
              {navItems.map((item) => (
                <NavLink key={item.path} {...item} />
              ))}
            </div>
          </nav>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
