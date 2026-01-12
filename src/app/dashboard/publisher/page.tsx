import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function PublisherPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center gap-4">
        <Briefcase className="h-8 w-8 text-primary" />
        <h1 className="font-semibold text-lg md:text-2xl">Publisher Dashboard</h1>
      </div>
       <Card>
          <CardHeader>
            <CardTitle>Welcome, Publisher!</CardTitle>
            <CardDescription>
              Manage your ad spaces and earnings here. This section is under construction.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
                <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">We are working hard to bring you a powerful publisher experience.</p>
            </div>
          </CardContent>
        </Card>
    </main>
  );
}
