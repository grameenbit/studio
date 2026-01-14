"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  PlusCircle,
  BrainCircuit,
  LogOut,
  Briefcase,
  Wallet,
  Code,
  Globe,
  BarChart,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Logo from "../icons/Logo";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";

const advertiserNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/create-ad", icon: PlusCircle, label: "Create Ad" },
  { href: "/dashboard/optimizer", icon: BrainCircuit, label: "Optimizer" },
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


export default function AppSidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  }

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2 justify-center group-data-[collapsible=icon]:hidden">
            <Logo className="h-8 w-auto" />
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
            <SidebarGroupLabel>Advertiser</SidebarGroupLabel>
            {advertiserNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                >
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
        <SidebarSeparator />
         <SidebarMenu>
            <SidebarGroupLabel>Publisher</SidebarGroupLabel>
            {publisherNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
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
      <SidebarFooter className="p-2 space-y-2">
        <div className="px-2 group-data-[collapsible=icon]:hidden">
             <Button variant="outline" className="w-full justify-start">
                <Wallet className="mr-2 h-4 w-4" />
                $0.00
            </Button>
        </div>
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
