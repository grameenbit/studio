"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AppSidebar from "./AppSidebar";
import { SidebarInset, SidebarTrigger } from "../ui/sidebar";
import { Skeleton } from "../ui/skeleton";
import { Wallet } from "lucide-react";
import { Button } from "../ui/button";

function FullscreenLoader() {
    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-background">
            <div className="space-y-4 w-full max-w-sm">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    )
}

function TopBar() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = router.pathname;
  
  const getTitle = () => {
    if(pathname?.includes('publisher')) return 'Publisher Dashboard'
    return 'Advertiser Dashboard'
  }

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-card px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <SidebarTrigger className="md:hidden"/>
        <div className="flex-1">
            <h1 className="font-semibold text-lg md:hidden">{getTitle()}</h1>
        </div>
        <Button variant="outline" size="sm" className="ml-auto">
            <Wallet className="mr-2 h-4 w-4" />
            $0.00
        </Button>
    </header>
  )
}

export default function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <FullscreenLoader />;
  }

  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <TopBar />
        {children}
      </SidebarInset>
    </>
  );
}
