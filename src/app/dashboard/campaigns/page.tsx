import AdTable from "@/components/dashboard/AdTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function CampaignsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
       <div className="flex items-center gap-4">
        <Briefcase className="h-8 w-8 text-primary" />
        <h1 className="font-semibold text-lg md:text-2xl">Campaigns</h1>
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Your Campaigns</CardTitle>
          <CardDescription>
            Manage your existing ad campaigns.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <AdTable />
        </CardContent>
      </Card>
    </main>
  );
}
