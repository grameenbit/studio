import AdTable from "@/components/dashboard/AdTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-semibold text-lg md:text-2xl">Your Ads</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Ad Campaigns</CardTitle>
          <CardDescription>
            Manage your ad campaigns and view their performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdTable />
        </CardContent>
      </Card>
    </main>
  );
}
