"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AppSidebar from "./AppSidebar";
import { SidebarInset } from "../ui/sidebar";
import { Skeleton } from "../ui/skeleton";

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
      <SidebarInset>{children}</SidebarInset>
    </>
  );
}
