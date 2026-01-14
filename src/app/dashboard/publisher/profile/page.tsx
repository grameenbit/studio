import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
       <div className="flex items-center gap-4">
            <User className="h-8 w-8 text-primary" />
            <h1 className="font-semibold text-lg md:text-2xl">Profile</h1>
        </div>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            You will be able to manage your profile and payment settings here.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p>Please check back later!</p>
        </CardContent>
      </Card>
    </main>
  );
}