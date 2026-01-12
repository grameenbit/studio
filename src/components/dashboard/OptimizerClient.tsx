"use client";

import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import type { Ad } from "@/lib/types";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Sparkles, Lightbulb, TrendingUp } from "lucide-react";
import { getAdOptimization } from "@/lib/actions";
import type { OptimizeAdPlacementOutput } from "@/ai/flows/optimize-ad-placement";

const adPerformanceSchema = z.object({
  adFormat: z.enum(['interstitial', 'banner', 'in-page push']),
  placement: z.string(),
  impressions: z.coerce.number().min(0),
  clicks: z.coerce.number().min(0),
  conversions: z.coerce.number().min(0),
  cost: z.coerce.number().min(0),
});

const optimizerSchema = z.object({
  adData: z.array(adPerformanceSchema).min(1, "Please provide data for at least one ad."),
  overallBudget: z.coerce.number().positive("Budget must be a positive number."),
  optimizationGoals: z.string().min(10, "Please describe your goals.").max(500),
});

export default function OptimizerClient() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [userAds, setUserAds] = useState<Ad[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<OptimizeAdPlacementOutput | null>(null);

  const form = useForm<z.infer<typeof optimizerSchema>>({
    resolver: zodResolver(optimizerSchema),
    defaultValues: {
      adData: [],
      optimizationGoals: "Maximize conversions while keeping cost per acquisition low.",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "adData",
  });

  useEffect(() => {
    async function fetchUserAds() {
      if (!user) return;
      const adsCollection = collection(db, "ads");
      const q = query(adsCollection, where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const ads = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ad));
      setUserAds(ads);
    }
    fetchUserAds();
  }, [user]);

  const handleCheckboxChange = (checked: boolean, ad: Ad) => {
    if (checked) {
      append({
        adFormat: ad.adType,
        placement: ad.performance.placement,
        impressions: ad.performance.impressions,
        clicks: ad.performance.clicks,
        conversions: ad.performance.conversions,
        cost: ad.performance.cost,
      });
    } else {
      const index = fields.findIndex(field => field.placement === ad.performance.placement && field.adFormat === ad.adType);
      if (index > -1) {
        remove(index);
      }
    }
  };

  async function onSubmit(values: z.infer<typeof optimizerSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const response = await getAdOptimization(values);
      if (response.success && response.data) {
        setResults(response.data);
        toast({ title: "Analysis Complete!", description: "AI suggestions have been generated." });
      } else {
        throw new Error(response.error || "Failed to get optimization suggestions.");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "An Error Occurred", description: error.message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Campaign Data</CardTitle>
          <CardDescription>Select ads and provide campaign details for analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Select Ads to Analyze</h3>
                <div className="space-y-2 p-3 rounded-md border max-h-60 overflow-y-auto">
                    {userAds.length > 0 ? userAds.map(ad => (
                        <div key={ad.id} className="flex items-center space-x-2">
                            <Checkbox 
                                id={ad.id}
                                onCheckedChange={(checked) => handleCheckboxChange(!!checked, ad)}
                                checked={fields.some(field => field.placement === ad.performance.placement && field.adFormat === ad.adType)}
                            />
                            <label htmlFor={ad.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {ad.title} <span className="text-muted-foreground capitalize">({ad.adType})</span>
                            </label>
                        </div>
                    )) : <p className="text-sm text-muted-foreground">No ads found. Create some ads first.</p>}
                </div>
              </div>
              <FormField
                control={form.control}
                name="overallBudget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Overall Budget ($)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 5000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="optimizationGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Optimization Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your main goals..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading || fields.length === 0}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Analyze Performance
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="lg:col-span-2">
        <Card className="min-h-full">
            <CardHeader>
                <CardTitle>AI-Powered Suggestions</CardTitle>
                <CardDescription>Optimal placements and formats based on your data.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                        <p className="font-semibold">Analyzing your data...</p>
                        <p className="text-sm text-muted-foreground">The AI is hard at work finding the best placements for your ads.</p>
                    </div>
                )}
                {!isLoading && !results && (
                     <div className="flex flex-col items-center justify-center text-center py-16">
                        <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="font-semibold">Ready for Analysis</p>
                        <p className="text-sm text-muted-foreground">Fill out the form to get your optimization suggestions.</p>
                    </div>
                )}
                {results && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Analysis Summary</h3>
                            <p className="text-sm text-muted-foreground bg-secondary p-4 rounded-lg">{results.summary}</p>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Recommendations</h3>
                            {results.suggestions.map((suggestion, index) => (
                                <Card key={index} className="bg-card">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-base">
                                            <TrendingUp className="h-5 w-5 text-green-500" />
                                            Place <Badge variant="secondary" className="capitalize">{suggestion.adFormat}</Badge> on <Badge>{suggestion.placement}</Badge>
                                        </CardTitle>
                                        <CardDescription>
                                            Expected Improvement: <span className="font-medium text-foreground">{suggestion.expectedImprovement}</span>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex items-start gap-3">
                                        <Lightbulb className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
                                        <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground mr-1">Reasoning:</span>{suggestion.reasoning}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
