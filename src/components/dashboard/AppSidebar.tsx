"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  PlusCircle,
  LogOut,
  Briefcase,
  Wallet,
  Code,
  Globe,
  BarChart,
  User,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Logo from "../icons/Logo";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const advertiserNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/campaigns", icon: Briefcase, label: "Campaigns" },
  { href: "/dashboard/create-campaign", icon: Zap, label: "Create Campaign" },
  { href: "/dashboard/realtime-analytics", icon: BarChart, label: "Real-time Analytics" },
  { href: "/dashboard/statistics", icon: BarChart, label: "Statistics" },
  { href: "/dashboard/wallet", icon: Wallet, label: "Wallet" },
];

const publisherNavItems = [
  { href: "/dashboard/publisher", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/publisher/ad-codes", icon: Code, label: "Ad Codes" },
  { href: "/dashboard/publisher/websites", icon: Globe, label: "Websites" },
  { href: "/dashboard/publisher/statistics", icon: BarChart, label: "Statistics" },
  { href: "/dashboard/publisher/realtime", icon: BarChart, label: "Real-time Analytics" },
  { href: "/dashboard/publisher/earnings", icon: Wallet, label: "Earnings" },
  { href: "/dashboard/publisher/profile", icon: User, label: "Profile" },
];

const PanelToggle = ({ activePanel, setActivePanel }: { activePanel: 'advertiser' | 'publisher', setActivePanel: (panel: 'advertiser' | 'publisher') => void }) => {
    return (
        <div className="flex items-center justify-center p-1 bg-gray-800/50 rounded-lg">
            <button 
                onClick={() => setActivePanel('advertiser')}
                className={cn(
                    "w-1/2 px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
                    activePanel === 'advertiser' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-gray-700/50'
                )}
            >
                Advertiser
            </button>
            <button
                onClick={() => setActivePanel('publisher')}
                className={cn(
                    "w-1/2 px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
                    activePanel === 'publisher' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-gray-700/50'
                )}
            >
                Publisher
            </button>
        </div>
    )
}

export default function AppSidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [activePanel, setActivePanel] = useState<'advertiser' | 'publisher'>(
    pathname.includes('/publisher') ? 'publisher' : 'advertiser'
  );

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  }

  const navItems = activePanel === 'advertiser' ? advertiserNavItems : publisherNavItems;

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-4 justify-start group-data-[collapsible=icon]:justify-center">
            <Logo className="h-8 w-auto group-data-[collapsible=icon]:hidden" />
        </div>
        <div className="px-4 group-data-[collapsible=icon]:hidden">
            <PanelToggle activePanel={activePanel} setActivePanel={setActivePanel} />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
            {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="[&[data-active=true]]:bg-sidebar-accent [&[data-active=true]]:text-sidebar-accent-foreground"
                >
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 space-y-4">
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={user?.email || 'Profile'}>
                    <Avatar className="h-8 w-8">
                        <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
                    </Avatar>
                    <span className="truncate">{user?.email}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut} tooltip="Sign Out">
                    <LogOut />
                    <span>Sign Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
