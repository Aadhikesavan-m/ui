import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Phone, 
  CheckSquare, 
  TrendingUp,
  Bell,
  MessageSquare,
  Settings,
  FileText,
  Shield,
  Sliders,
  Building2,
  Coins,
  GitBranch,
  ListChecks,
  BarChart,
  LogOut,
  Menu,
  PanelLeft,
  ChevronDown,
  UserPlus,
  Database
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import pveLogo from "@/assets/pve-logo.png";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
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
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Lead Management", url: "/leads", icon: Users },
  { title: "Daily Activity", url: "/calls", icon: Phone },
  { title: "Prospect Customers", url: "/prospects", icon: UserPlus },
  { title: "Master Data", url: "/master-data", icon: Database },
  { title: "Tasks", url: "/tasks", icon: CheckSquare },
  { title: "Financial Planning", url: "/financial-planning", icon: TrendingUp },
  { title: "Follow-ups", url: "/follow-ups", icon: FileText },
  { title: "Workflow Approvals", url: "/workflow-approvals", icon: ListChecks },
  { title: "Workflow Processes", url: "/workflow-processes", icon: GitBranch },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Messages", url: "/messages", icon: MessageSquare },
  { title: "Settings", url: "/settings", icon: Settings },
];

const adminMenuItems = [
  { title: "Custom Fields", url: "/admin/custom-fields", icon: Sliders },
  { title: "Franchise Management", url: "/admin/franchises", icon: Building2 },
  { title: "Financial Products", url: "/admin/products", icon: Coins },
  { title: "Document Master", url: "/admin/document-master", icon: FileText },
  { title: "Report Master", url: "/admin/report-master", icon: BarChart },
];

interface TopNavbarProps {
  username: string | null;
  onLogout: () => void;
  onToggleNav: () => void;
  isMobile: boolean;
}

export function TopNavbar({ username, onLogout, onToggleNav, isMobile }: TopNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <header className="border-b border-border bg-sidebar sticky top-0 z-50">
      {/* Main header row */}
      <div className="h-12 px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Mobile menu trigger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-sidebar-foreground">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-sidebar p-0">
              <div className="p-4 border-b border-sidebar-border">
                <div className="flex items-center gap-2">
                  <img src={pveLogo} alt="Vipassana Logo" className="h-8 w-auto" />
                  <div>
                    <h2 className="text-sm font-semibold text-sidebar-foreground">Vipassana</h2>
                    <p className="text-xs text-sidebar-foreground/60">{username}</p>
                  </div>
                </div>
              </div>
              <nav className="p-2 space-y-1 overflow-y-auto max-h-[calc(100vh-120px)]">
                <p className="px-3 py-2 text-xs font-medium text-sidebar-foreground/60">Main Menu</p>
                {menuItems.map((item) => (
                  <NavLink
                    key={item.title}
                    to={item.url}
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                    activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </NavLink>
                ))}
                <Collapsible open={adminOpen} onOpenChange={setAdminOpen}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-xs font-medium text-sidebar-foreground/60">
                    <span className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Admin
                    </span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${adminOpen ? 'rotate-180' : ''}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-1">
                    {adminMenuItems.map((item) => (
                      <NavLink
                        key={item.title}
                        to={item.url}
                        className="flex items-center gap-3 px-3 py-2 pl-6 rounded-md text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                        activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </NavLink>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-sidebar-foreground hidden sm:block">{username}</span>
          {!isMobile && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onToggleNav} className="text-sidebar-foreground hover:bg-sidebar-accent">
                  <PanelLeft className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Move nav to side</p>
              </TooltipContent>
            </Tooltip>
          )}
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="relative text-sidebar-foreground hover:bg-sidebar-accent">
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
              <DropdownMenuItem onClick={onLogout} className="text-destructive cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Desktop navigation row - hidden on mobile */}
      <nav className="hidden md:flex items-center gap-1 px-4 py-2 overflow-x-auto scrollbar-hide bg-sidebar-accent/30">
        {menuItems.slice(0, 8).map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors whitespace-nowrap"
            activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
          >
            <item.icon className="h-4 w-4" />
            <span>{item.title}</span>
          </NavLink>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-sidebar-foreground hover:bg-sidebar-accent gap-1">
              More
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {menuItems.slice(8).map((item) => (
              <DropdownMenuItem key={item.title} asChild>
                <NavLink to={item.url} className="flex items-center gap-2 cursor-pointer">
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </NavLink>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Admin
            </DropdownMenuLabel>
            {adminMenuItems.map((item) => (
              <DropdownMenuItem key={item.title} asChild>
                <NavLink to={item.url} className="flex items-center gap-2 cursor-pointer">
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </NavLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}
