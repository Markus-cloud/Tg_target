import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { initTelegramWebApp, getTelegramUser } from "@/lib/telegram";
import { Hash, Send, Users, LayoutDashboard, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Dashboard from "@/pages/Dashboard";
import ChannelParsing from "@/pages/ChannelParsing";
import Broadcasting from "@/pages/Broadcasting";
import AudienceParsing from "@/pages/AudienceParsing";
import { useTranslate } from "@/i18n";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/parsing" component={ChannelParsing} />
      <Route path="/broadcast" component={Broadcasting} />
      <Route path="/audience" component={AudienceParsing} />
      <Route component={Dashboard} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    { path: "/parsing", label: t.nav.channelParsing, icon: Hash },
    { path: "/broadcast", label: t.nav.broadcasting, icon: Send },
    { path: "/audience", label: t.nav.audience, icon: Users },
  ];

  const NavLink = ({ path, label, icon: Icon, mobile = false }: any) => {
    const isActive = location === path;
    const baseClass = mobile
      ? "flex items-center gap-3 px-4 py-3 rounded-lg text-base"
      : "flex items-center gap-2 px-4 py-2 rounded-lg text-sm";
    
    return (
      <Link href={path}>
        <a 
          className={`${baseClass} hover-elevate active-elevate-2 ${
            isActive 
              ? "bg-primary text-primary-foreground" 
              : "text-foreground"
          }`}
          onClick={() => mobile && setMobileMenuOpen(false)}
          data-testid={`link-${label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <Icon className="w-4 h-4" />
          {label}
        </a>
      </Link>
    );
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background flex flex-col">
          <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center justify-between px-4 h-16">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  data-testid="button-menu-toggle"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Send className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h1 className="text-xl font-bold" data-testid="text-app-title">{t.app.title}</h1>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-2">
                {navItems.map((item) => (
                  <NavLink key={item.path} {...item} />
                ))}
              </nav>

              <div className="flex items-center gap-3">
                {user && (
                  <Badge variant="secondary" className="hidden sm:flex" data-testid="badge-user">
                    {user.first_name}
                  </Badge>
                )}
              </div>
            </div>

            {mobileMenuOpen && (
              <div className="md:hidden border-t border-border bg-background">
                <nav className="p-4 space-y-2">
                  {navItems.map((item) => (
                    <NavLink key={item.path} {...item} mobile />
                  ))}
                </nav>
              </div>
            )}
          </header>

          <main className="flex-1">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
