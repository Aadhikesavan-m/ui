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
  UserPlus,
  Database
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import pveLogo from "@/assets/pve-logo.png";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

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

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const { username } = useAuth();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent className="overflow-y-auto scrollbar-hide">
        <div className="p-3">
          <div className="flex items-center gap-2">
            <img src={pveLogo} alt="Vipassana Logo" className="h-8 w-auto" />
            {!isCollapsed && (
              <div>
                <h2 className="text-sm font-semibold text-sidebar-foreground">Vipassana</h2>
                <p className="text-xs text-sidebar-foreground/60">{username}</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup className="py-2">
          <SidebarGroupLabel className="px-2 py-1.5">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className="flex items-center gap-3 transition-colors py-2"
                        activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="py-2">
          <SidebarGroupLabel className="px-2 py-1.5">
            <Shield className="h-4 w-4 mr-2 inline" />
            Admin
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 transition-colors py-2"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
