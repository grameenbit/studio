import AdTable from "@/components/dashboard/AdTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1585776245991-a6905417865f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhZCUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzE5NDI4NjU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Ad technology background"
          fill
          className="object-cover"
          data-ai-hint="ad technology"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-0 flex flex-col items-start justify-end p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 drop-shadow-md">
            Welcome to AdSync Network
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-6 drop-shadow-sm">
            The all-in-one platform to create, manage, and optimize your digital advertising campaigns. Let's grow your business together.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard/create-ad">
              Create Your First Ad <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
      
      {/* Ad Campaigns Table */}
      <div className="p-4 md:p-8">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Your Ad Campaigns</CardTitle>
            <CardDescription>
              Manage your ad campaigns and view their performance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdTable />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
