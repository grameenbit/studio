import OptimizerClient from "@/components/dashboard/OptimizerClient";
import { BrainCircuit } from "lucide-react";

export default function OptimizerPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center gap-4">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="font-semibold text-lg md:text-2xl">AI Ad Optimizer</h1>
      </div>
      <p className="text-muted-foreground max-w-3xl">
        Analyze your ad performance data and get AI-powered suggestions for optimal placements and formats to maximize your campaign's impact.
      </p>
      <OptimizerClient />
    </main>
  );
}
