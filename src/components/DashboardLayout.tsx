import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Search, LogOut, PanelLeft, PanelTop } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";
import { TopNavbar } from "@/components/TopNavbar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { logout, username } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [navPosition, setNavPosition] = useState<'left' | 'top'>('left');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setNavPosition('top');
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    navigate('/login');
  };

  const toggleNavPosition = () => {
    setNavPosition(prev => prev === 'left' ? 'top' : 'left');
  };

  // Top navigation layout
  if (navPosition === 'top') {
    return (
      <div className="min-h-screen flex flex-col w-full bg-background">
        <TopNavbar 
          username={username} 
          onLogout={handleLogout} 
          onToggleNav={toggleNavPosition}
          isMobile={isMobile}
        />
        <main className="flex-1 p-3 sm:p-4 md:p-6 overflow-hidden">
          <div className="h-full overflow-y-auto scrollbar-hide">
            {children}
          </div>
        </main>
      </div>
    );
  }

  // Side navigation layout (default for desktop)
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-12 border-b border-border bg-card sticky top-0 z-10">
            <div className="h-full px-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-2" />
              </div>
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={toggleNavPosition}>
                      <PanelTop className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Move nav to top</p>
                  </TooltipContent>
                </Tooltip>
                <ThemeToggle />
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-accent text-[10px]">
                    3
                  </Badge>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full bg-primary text-primary-foreground">
                      <span className="text-sm font-semibold">
                        {username?.substring(0, 2).toUpperCase() || 'US'}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">Account</p>
                        <p className="text-xs text-muted-foreground">{username}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>
          <main className="flex-1 p-3 sm:p-4 md:p-6 overflow-hidden">
            <div className="h-full overflow-y-auto scrollbar-hide">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
