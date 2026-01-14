import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function EarningsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="flex items-center gap-4">
            <Wallet className="h-8 w-8 text-primary" />
            <h1 className="font-semibold text-lg md:text-2xl">Earnings</h1>
        </div>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            A detailed breakdown of your earnings and payment history will be available here.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p>Please check back later!</p>
        </CardContent>
      </Card>
    </main>
  );
}