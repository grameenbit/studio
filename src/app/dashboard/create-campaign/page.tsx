import CreateAdForm from "@/components/dashboard/CreateAdForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateCampaignPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="mx-auto grid w-full max-w-2xl items-start gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Create a New Campaign</CardTitle>
            <CardDescription>
              Fill out the details below to launch your new ad campaign.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CreateAdForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
