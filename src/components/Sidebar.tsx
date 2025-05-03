
import React from 'react';
import { useAuth, UserRole } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  BarChart,
  Box,
  Building,
  Factory,
  FollowUp,
  Map,
  PieChart,
  Production,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Silo,
  Store,
  Truck,
  Users,
  Wheat,
} from 'lucide-react';

// Fix for the custom icons that don't exist in lucide-react
const FollowUp = Users;
const Production = Wheat;
const Silo = Building;

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed?: boolean;
}

interface SidebarItem {
  title: string;
  icon: React.ElementType;
  href: string;
  role: UserRole[];
}

const mainItems: SidebarItem[] = [
  {
    title: "Dashboard",
    icon: PieChart,
    href: "/dashboard",
    role: ["admin", "follow-up", "transportation", "distribution", "production", "silo", "bakery", "milling"]
  },
  {
    title: "Follow-Up",
    icon: ShieldCheck,
    href: "/follow-up",
    role: ["admin", "follow-up"]
  },
  {
    title: "Transportation",
    icon: Truck,
    href: "/transportation",
    role: ["admin", "transportation"]
  },
  {
    title: "Distribution",
    icon: ShoppingCart,
    href: "/distribution",
    role: ["admin", "distribution"]
  },
  {
    title: "Production",
    icon: Wheat,
    href: "/production",
    role: ["admin", "production"]
  }
];

const companyItems: SidebarItem[] = [
  {
    title: "Silo Companies",
    icon: Building,
    href: "/silo",
    role: ["admin", "follow-up", "silo"]
  },
  {
    title: "Bakery Companies",
    icon: Store,
    href: "/bakery",
    role: ["admin", "follow-up", "bakery"]
  },
  {
    title: "Milling Companies",
    icon: Factory,
    href: "/milling",
    role: ["admin", "follow-up", "milling"]
  }
];

const utilityItems: SidebarItem[] = [
  {
    title: "Search",
    icon: Search,
    href: "/search",
    role: ["admin", "follow-up", "transportation", "distribution", "production", "silo", "bakery", "milling"]
  },
  {
    title: "Reports",
    icon: BarChart,
    href: "/reports",
    role: ["admin", "follow-up", "transportation", "distribution", "production"]
  },
  {
    title: "Map View",
    icon: Map,
    href: "/map",
    role: ["admin", "transportation", "distribution"]
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/settings",
    role: ["admin"]
  }
];

const Sidebar = ({ isCollapsed, className }: SidebarProps) => {
  const { user } = useAuth();
  const location = useLocation();
  
  if (!user) return null;
  
  const userRole = user.role;
  
  const filteredMainItems = mainItems.filter(item => item.role.includes(userRole as UserRole));
  const filteredCompanyItems = companyItems.filter(item => item.role.includes(userRole as UserRole));
  const filteredUtilityItems = utilityItems.filter(item => item.role.includes(userRole as UserRole));
  
  return (
    <div className={cn("pb-12 h-screen", className)}>
      <div className="space-y-4 py-4">
        <div className="px-4 py-2">
          {!isCollapsed && (
            <h2 className="px-2 text-lg font-semibold tracking-tight">
              Navigation
            </h2>
          )}
        </div>
        <ScrollArea className="h-[calc(100vh-10rem)]">
          <div className="space-y-1 px-2">
            {filteredMainItems.map((item, index) => (
              <Link to={item.href} key={index}>
                <Button 
                  variant={location.pathname === item.href ? "secondary" : "ghost"} 
                  className={cn(
                    "w-full justify-start",
                    isCollapsed && "justify-center"
                  )}
                >
                  <item.icon className={cn("h-5 w-5", isCollapsed ? "mr-0" : "mr-2")} />
                  {!isCollapsed && <span>{item.title}</span>}
                </Button>
              </Link>
            ))}
          </div>
          
          {filteredCompanyItems.length > 0 && (
            <>
              <div className="px-4 py-2">
                {!isCollapsed && (
                  <h2 className="px-2 text-lg font-semibold tracking-tight mt-4">
                    Companies
                  </h2>
                )}
              </div>
              <div className="space-y-1 px-2">
                {filteredCompanyItems.map((item, index) => (
                  <Link to={item.href} key={index}>
                    <Button 
                      variant={location.pathname === item.href ? "secondary" : "ghost"} 
                      className={cn(
                        "w-full justify-start",
                        isCollapsed && "justify-center"
                      )}
                    >
                      <item.icon className={cn("h-5 w-5", isCollapsed ? "mr-0" : "mr-2")} />
                      {!isCollapsed && <span>{item.title}</span>}
                    </Button>
                  </Link>
                ))}
              </div>
            </>
          )}
          
          <div className="px-4 py-2">
            {!isCollapsed && (
              <h2 className="px-2 text-lg font-semibold tracking-tight mt-4">
                Utilities
              </h2>
            )}
          </div>
          <div className="space-y-1 px-2">
            {filteredUtilityItems.map((item, index) => (
              <Link to={item.href} key={index}>
                <Button 
                  variant={location.pathname === item.href ? "secondary" : "ghost"} 
                  className={cn(
                    "w-full justify-start",
                    isCollapsed && "justify-center"
                  )}
                >
                  <item.icon className={cn("h-5 w-5", isCollapsed ? "mr-0" : "mr-2")} />
                  {!isCollapsed && <span>{item.title}</span>}
                </Button>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default Sidebar;
