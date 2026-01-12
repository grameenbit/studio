"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { addCampaign } from "@/lib/firestore";
import type { CampaignType } from "@/lib/types";
import { uploadImage } from "@/lib/actions";

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  targetUrl: z.string().url("Please enter a valid URL."),
  campaignType: z.enum(["interstitial", "banner", "in-page push"], {
    required_error: "You need to select a campaign type.",
  }),
  cpc: z.coerce.number().positive("CPC must be a positive number."),
  dailyBudget: z.coerce.number().positive("Daily budget must be a positive number."),
  image: z.custom<FileList>().refine(files => files && files.length > 0, "An image is required."),
});

export default function CreateAdForm() {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      targetUrl: "https://",
      cpc: 0.50,
      dailyBudget: 20,
    },
  });
  
  const imageRef = form.register("image");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "You must be logged in." });
      return;
    }
    setIsLoading(true);

    try {
      const imageFile = values.image[0];
      if (!imageFile) {
        throw new Error("Image file not found.");
      }

      // 1. Upload image
      const formData = new FormData();
      formData.append("image", imageFile);
      const uploadResult = await uploadImage(formData);

      if (!uploadResult.success || !uploadResult.url) {
        throw new Error(uploadResult.error || "Image upload failed.");
      }

      // 2. Add ad to Firestore
      await addCampaign({
        ownerId: user.uid,
        title: values.title,
        campaignType: values.campaignType as CampaignType,
        targetUrl: values.targetUrl,
        imageUrl: uploadResult.url,
        cpc: values.cpc,
        dailyBudget: values.dailyBudget,
      });

      toast({
        title: "Success!",
        description: "Your new campaign has been created.",
      });
      router.push("/dashboard");

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to create campaign",
        description: error.message || "An unknown error occurred.",
      });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Summer Sale Banner" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="campaignType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an ad type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="banner">Banner (300x250)</SelectItem>
                  <SelectItem value="interstitial">Interstitial</SelectItem>
                  <SelectItem value="in-page push">In-Page Push</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
         <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="cpc"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Cost Per Click (CPC)</FormLabel>
                <FormControl>
                    <Input type="number" step="0.01" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="dailyBudget"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Daily Budget ($)</FormLabel>
                <FormControl>
                    <Input type="number" step="1" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="targetUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Target URL</FormLabel>
              <FormControl>
                <Input placeholder="https://yourproduct.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Campaign Image</FormLabel>
              <FormControl>
                <Input type="file" accept="image/*" {...imageRef} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
            <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Campaign
            </Button>
        </div>
      </form>
    </Form>
  );
}
