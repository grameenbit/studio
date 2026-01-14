import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code } from "lucide-react";

export default function AdCodesPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
       <div className="flex items-center gap-4">
        <Code className="h-8 w-8 text-primary" />
        <h1 className="font-semibold text-lg md:text-2xl">Ad Codes</h1>
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            This section is under construction. You will be able to generate and manage ad codes for your websites here.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p>Please check back later!</p>
        </CardContent>
      </Card>
    </main>
  );
}